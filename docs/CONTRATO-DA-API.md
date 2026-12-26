# Contrato da API

O que a API oferece à interface. Cada função de `PortalService` ([src/services/types.ts](../src/services/types.ts)) tem uma seção aqui. A escolha da implementação fica em [src/services/portal.ts](../src/services/portal.ts).

A API está em `portal-virgente-api` e segue este documento.

## Resumo

| Função | Endereço | Quem pode |
| --- | --- | --- |
| `signIn` | `POST /api/session` | Qualquer pessoa |
| `getCurrentUser` | `GET /api/session` | Qualquer pessoa |
| `changePassword` | `PUT /api/session/password` | Gestor e fiscal |
| `signOut` | `DELETE /api/session` | Qualquer pessoa |
| `getDashboard` | `GET /api/dashboard` | Gestor e fiscal |
| `listContracts` | `GET /api/contracts` | Gestor e fiscal |
| `getContract` | `GET /api/contracts/{id}` | Gestor e fiscal |
| `getDocumentUrl` | `GET /api/contracts/{id}/document` | Gestor e fiscal |
| `createContract` | `POST /api/contracts` | Gestor |
| `updateContract` | `PUT /api/contracts/{id}` | Gestor |
| `addAmendment` | `POST /api/contracts/{id}/amendments` | Gestor |
| `addOccurrence` | `POST /api/contracts/{id}/occurrences` | Fiscal do contrato |
| `signDocument` | `POST /api/contracts/{id}/signatures` | Gestor e fiscal do contrato |
| `closeContract` | `POST /api/contracts/{id}/closure` | Gestor |
| `searchSuppliers` | `GET /api/suppliers` | Gestor e fiscal |
| `getSupplier` | `GET /api/suppliers/{id}` | Gestor e fiscal |
| `createSupplier` | `POST /api/suppliers` | Gestor |
| `updateSupplier` | `PUT /api/suppliers/{id}` | Gestor |
| `deleteSupplier` | `DELETE /api/suppliers/{id}` | Gestor |
| `listInspectors` | `GET /api/inspectors` | Gestor e fiscal |
| `listUsers` | `GET /api/users` | Gestor |
| `createUser` | `POST /api/users` | Gestor |
| `updateUser` | `PUT /api/users/{id}` | Gestor |
| `resetPassword` | `PUT /api/users/{id}/password` | Gestor |
| `deleteUser` | `DELETE /api/users/{id}` | Gestor |

O gestor vê todos os contratos. O fiscal vê só os contratos em que é o responsável, inclusive nos totais do painel e da lista.

## Regras gerais

**Sessão.** Cookie `HttpOnly`, `Secure` e `SameSite=Strict`, no mesmo endereço do portal. O navegador nunca guarda token. As chamadas que gravam conferem a origem do pedido e respondem `validation` quando ela não é o portal.

**Permissão.** Sempre conferida no servidor. Esconder o botão na tela não protege nada.

**Formatos**

| Dado | Formato |
| --- | --- |
| Dinheiro | Inteiro em centavos, até `9999999999999` |
| Data (`startDate`, `endDate`, `occurredOn`, `today`) | `AAAA-MM-DD`, no fuso de Brasília |
| Momento (`createdAt`, `closedAt`) | ISO 8601 em UTC, como `2026-12-26T13:00:00.000Z` |
| Percentual | Número com até 4 casas, em que `4.56` é 4,56% |
| CNPJ | 14 caracteres, sem pontuação. Aceita o formato novo, com letras |

**Versão.** Todo contrato tem `version`, que começa em 1. Quem altera, adita ou encerra envia a versão que leu. Se ela não for a atual, a resposta é `conflict` e nada é gravado. Cada uma dessas gravações soma 1. A ocorrência não envia nem muda a versão, para o fiscal não atrapalhar quem está com o contrato aberto.

**Gravação.** O contrato, o aditivo e o histórico são gravados juntos ou não são gravados. As gravações respondem com o contrato inteiro e atualizado.

**Ordem das conferências.** Sessão, perfil, existência do contrato, contrato encerrado, versão e, por último, os campos. Um dado de tipo errado, como texto no lugar de número, é recusado logo depois do perfil.

## Erros

```json
{ "kind": "validation", "message": "Confira os campos destacados.", "fields": { "endDate": "O término precisa ser depois do início." } }
```

| `kind` | HTTP | Quando | O que a tela faz |
| --- | --- | --- | --- |
| `validation` | 422 | Dado inválido, senha errada ou contrato já encerrado | Mostra `message` e marca cada campo de `fields` |
| `session` | 401 | Não há sessão ou ela terminou | Leva para a entrada e explica |
| `notFound` | 404 | Não existe ou o perfil não pode ver nem fazer | Mostra que não encontrou |
| `conflict` | 409 | A versão enviada não é a atual | Mantém o que foi digitado e oferece recarregar |
| `connection` | sem resposta ou 5xx | Falha de rede ou do servidor | Oferece tentar de novo |

`message` e `fields` são mostrados à pessoa. Escreva em português e sem detalhe técnico. A falta de permissão responde `notFound`, para não revelar que o contrato existe.

`session` e `connection` podem acontecer nas chamadas que exigem sessão e não se repetem nas seções abaixo.

## Sessão

### `signIn(email, password, role)`

- **Envia:** `{ "email": "...", "password": "...", "role": "manager" }`, em que `role` é `manager` ou `inspector`
- **Responde:** 200 com `CurrentUser` e o cookie da sessão. `mustChangePassword` diz se a senha ainda é a provisória.
- **Erros:** `validation`, com a mesma mensagem para e-mail desconhecido, senha errada e perfil diferente do cadastrado. O perfil da sessão vem sempre do cadastro, nunca do que foi enviado. Não use `session` aqui, que significa sessão terminada. Depois de 5 senhas erradas, a mensagem pede para esperar 15 minutos.

### `getCurrentUser()`

- **Responde:** 200 com `CurrentUser`, ou 200 com `null` se ninguém entrou.

### `changePassword(input)`

- **Envia:** `currentPassword` e `password`, a nova, de 8 a 128 caracteres e diferente da atual.
- **Responde:** 204. A sessão atual continua, e as outras da pessoa terminam.
- **Erros:** `validation` e `session`. Cada `currentPassword` errada conta no limite de tentativas da entrada.
- **Regra:** enquanto `mustChangePassword` for `true`, a API só aceita `getCurrentUser`, `changePassword` e `signOut`. O resto responde `validation`.

### `signOut()`

- **Responde:** 204 e apaga a sessão. Sem sessão, também responde 204.

## Consulta de contratos

### `getDashboard(filters)`

- **Envia no endereço:** `query`, `supplierId` e `inspectorId`, todos opcionais.
- **Responde:** 200 com `Dashboard`.
- **Regras:** `activeCount` e `activeTotalInCents` contam os contratos ativos. `overdueCount` conta os vencidos sem encerrar. `expirations` agrupa por data de término os contratos abertos que vencem de hoje até 90 dias, em ordem de data. `today` é a data do servidor em Brasília.

### `listContracts(filters)`

- **Envia no endereço:** os filtros do painel e mais `status` (`active`, `overdue` ou `closed`), `expiryRange` (`30`, `60` ou `90`) e `page`, a partir de 1.
- **Responde:** 200 com `ContractPage`, com 20 contratos por página.
- **Regras**
  - As faixas são de 0 a 30, de 31 a 60 e de 61 a 90 dias, com as bordas incluídas.
  - Os abertos vêm antes dos encerrados. Dentro de cada grupo, vem antes o que termina primeiro.
  - `totalCount` e `totalInCents` somam todas as páginas.
  - Uma página além da última responde com a última, e `page` diz qual foi.
  - `query` procura cada palavra no número, no objeto, na razão social e no CNPJ, sem diferenciar acento nem maiúscula. Todas as palavras precisam aparecer.

### `getContract(id)`

- **Responde:** 200 com `Contract`. Aditivos, ocorrências e histórico vêm do mais novo para o mais antigo.
- **Erros:** `notFound`.

### `getDocumentUrl(id, isSigned)`

- **Responde:** 200 com o PDF, `Content-Type: application/pdf`, `Content-Disposition: inline` e `X-Content-Type-Options: nosniff`.
- **Erros:** `notFound`.
- **No portal:** a função devolve este endereço para o link abrir. Ela devolve `null` quando não há arquivo.
- **Com `isSigned`:** o endereço é `/api/contracts/{id}/signed-document`. A API responde com uma cópia do PDF e uma folha com as assinaturas do arquivo atual. O original continua inteiro no começo da cópia. Um PDF que não aceita páginas novas recebe só a folha. Sem assinatura do arquivo atual, responde `validation`.

## Gravação de contratos

### `createContract(data, document)`

- **Envia:** `multipart/form-data` com `data` (JSON de `ContractInput`) e `document` (o PDF).
- **Responde:** 201 com `Contract`.
- **Erros:** `validation`, nos campos abaixo.

| Campo | Regra |
| --- | --- |
| `number` | De 1 a 40 caracteres. Não se repete, sem diferenciar maiúscula |
| `subject` | De 10 a 2.000 caracteres |
| `supplierCnpj` | CNPJ válido |
| `supplierName` | De 2 a 200 caracteres. Se o CNPJ já existe, vale o nome já cadastrado. Se não, o fornecedor é criado |
| `valueInCents` | Maior que zero |
| `startDate`, `endDate` | Datas reais, com o término depois do início e a partir de hoje, em Brasília. O início pode estar no passado, desde 1900 |
| `inspectorId` | Um fiscal que existe |
| `document` | Obrigatório, até 4 MB. O conteúdo começa com `%PDF-`; não confie no nome nem no tipo informado |

### `updateContract(id, update)`

- **Envia:** `multipart/form-data` com `version`, `data` (JSON de `ContractInput`) e `document`, só se o arquivo for trocado.
- **Responde:** 200 com `Contract`.
- **Erros:** `validation`, `notFound` e `conflict`.
- **Regras:** as mesmas do cadastro, mas um término já gravado pode continuar no passado. Só um término mudado precisa ser a partir de hoje. Depois do primeiro aditivo, `valueInCents`, `startDate` e `endDate` não mudam mais por aqui. Antes dele, mudar o valor ou o término também muda `initialValueInCents` ou `initialEndDate`.

### `addAmendment(id, input)`

- **Envia:** `version`, `justification` (de 10 a 2.000 caracteres) e um destes tipos:

```json
{ "type": "term", "newEndDate": "2027-07-04", "version": 3, "justification": "..." }
{ "type": "value", "differenceInCents": -5000000, "version": 3, "justification": "..." }
{ "type": "adjustment", "percentage": 4.56, "version": 3, "justification": "..." }
```

- **Responde:** 201 com `Contract`.
- **Erros:** `validation`, `notFound` e `conflict`.
- **Regras**
  - `term`: a data é diferente do término atual e posterior ao início.
  - `value`: diferente de zero. Negativo é supressão, e o contrato precisa continuar acima de zero.
  - `adjustment`: diferente de zero, maior que -100 e até 1.000. Calcula sobre o valor atual e arredonda para o centavo mais próximo, com meio centavo para cima. Use inteiros, não ponto flutuante: [src/domain/money.ts](../src/domain/money.ts).
  - Acréscimos acima de 25% do valor inicial geram um aviso na tela, mas não impedem a gravação.

### `addOccurrence(id, input)`

- **Envia:** `severity` (`info`, `warning` ou `critical`), `occurredOn` e `description` (de 10 a 4.000 caracteres).
- **Responde:** 201 com `Contract`.
- **Erros:** `validation` e `notFound`.
- **Regras:** a data vai do início do contrato até hoje, em Brasília.

### `signDocument(id, input)`

- **Envia:** `version`, `password` (a senha de quem está na sessão) e `mark`, a assinatura que aparece no contrato: `{ "kind": "typed", "content": "Lia Campos" }`, com 2 a 200 caracteres, ou `{ "kind": "drawn", "content": "M10 20L30 40" }`, com só os traços `M` e `L` de um quadro de 400 por 150 e até 20.000 caracteres.
- **Responde:** 201 com `Contract`, com a assinatura no começo de `signatures`.
- **Erros:** `validation`, `notFound` e `conflict`.
- **Regras**
  - É uma assinatura eletrônica interna. Guarda quem assinou, o perfil, o momento e o SHA-256 do PDF. Não usa certificado ICP-Brasil nem serviço externo.
  - A assinatura digitada é igual ao nome do cadastro, sem diferenciar acento nem maiúscula.
  - A senha é conferida antes do contrato, e cada erro conta no limite de tentativas da entrada.
  - Cada pessoa assina o mesmo PDF uma vez. Contrato encerrado não aceita assinatura.
  - A assinatura vale para o PDF, não para os aditivos. Se o arquivo mudar, ela continua no registro, mas `documentSha256` deixa de ser igual a `document.sha256`, e a pessoa pode assinar o novo.
  - Como a ocorrência, não muda a versão do contrato.

### `closeContract(id, input)`

- **Envia:** `version` e `reason` (de 5 a 500 caracteres).
- **Responde:** 200 com `Contract`, com `closedAt` e `closureReason` preenchidos.
- **Erros:** `validation`, `notFound` e `conflict`.
- **Regras:** o encerramento não tem volta. Depois dele, nenhuma gravação é aceita no contrato.

## Fornecedores e fiscais

### `searchSuppliers(query)`

- **Envia no endereço:** `query`, que pode ser vazio.
- **Responde:** 200 com até 20 `Supplier`, em ordem alfabética. Procura no nome e no CNPJ, com a mesma regra da lista de contratos.

### `getSupplier(id)`

- **Responde:** 200 com `Supplier`. A lista usa para mostrar o nome quando o filtro vem do endereço.
- **Erros:** `notFound`.

### `createSupplier(input)`

- **Envia:** `name` (de 2 a 200 caracteres) e `cnpj`.
- **Responde:** 201 com `Supplier`.
- **Erros:** `validation` para nome curto e CNPJ inválido ou já cadastrado, e `notFound` para o fiscal.

### `updateSupplier(id, input)`

- **Envia:** os mesmos campos de `createSupplier`.
- **Responde:** 200 com `Supplier`.
- **Erros:** `validation` e `notFound`.
- **Regras**
  - O CNPJ só muda enquanto a empresa não tem contrato, porque outro CNPJ é outra empresa.
  - O novo nome aparece em todos os contratos da empresa, inclusive na busca, e cada um ganha uma linha no histórico com o nome anterior. A versão do contrato não muda.

### `deleteSupplier(id)`

- **Responde:** 204.
- **Erros:** `validation` se a empresa tem algum contrato, mesmo encerrado, e `notFound`.

### `listInspectors()`

- **Responde:** 200 com todos os `Inspector`, em ordem alfabética.

## Usuários

### `listUsers()`

- **Responde:** 200 com todos os `User`, em ordem alfabética.
- **Erros:** `notFound` para o fiscal.

### `createUser(input)`

- **Envia:** `name` (de 2 a 200 caracteres), `email`, `role` e `password` (de 8 a 128 caracteres, sem retirar espaços).
- **Responde:** 201 com `User`, sem a senha. O e-mail é gravado sem espaços em volta e em minúsculas.
- **Erros:** `validation` para nome curto, e-mail inválido ou já cadastrado e senha fora do tamanho, e `notFound` para o fiscal.
- **Senha:** o gestor digita ou gera no navegador e entrega à pessoa. Guarde só o hash e nunca registre a senha no log.
- **Senha provisória:** ela só serve para a pessoa criar a própria senha, com `changePassword`.

### `updateUser(id, input)`

- **Envia:** `name`, `email` e `role`. A senha não muda por aqui.
- **Responde:** 200 com `User`.
- **Erros:** `validation` e `notFound`.
- **Regras:** ninguém muda o próprio perfil, e o fiscal de contrato em aberto não vira gestor.

### `resetPassword(id, password)`

- **Envia:** `{ "password": "..." }`, com 8 a 128 caracteres. Ela é provisória, como a do cadastro.
- **Responde:** 204. A pessoa sai do portal em todos os aparelhos, e o bloqueio por tentativas dela termina.
- **Erros:** `validation` e `notFound`. O gestor não usa isto na própria conta, porque `changePassword` pede a senha atual.

### `deleteUser(id)`

- **Responde:** 204. A pessoa sai das listas, perde a sessão na hora, e o e-mail fica livre para outro cadastro.
- **Erros:** `validation` e `notFound`.
- **Regras**
  - Ninguém apaga o próprio cadastro, então sempre sobra um gestor.
  - Quem é fiscal de contrato em aberto não pode ser apagado. Os contratos precisam passar para outro fiscal antes.
  - O nome continua nos aditivos, nas ocorrências e no histórico. Por isso o banco marca a pessoa como apagada, sem remover a linha.

## Como conferir

O conjunto de testes em [tests/service/portal-contract.ts](../tests/service/portal-contract.ts) é escrito contra `PortalService`. Ele roda com a simulação e com a API real.
