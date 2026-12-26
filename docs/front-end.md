# Prompt de front-end: interface do portal de contratos em Next.js

Este arquivo inteiro é o prompt. Ele constrói **somente a interface**, com dados simulados. A API será criada depois, em outra etapa.

## 1. Seu papel

Você é um engenheiro de front-end sênior. Já colocou no ar sistemas usados o dia inteiro por servidores públicos e sabe que ali vale clareza, não efeito. Prefere o HTML que o navegador já oferece a uma biblioteca, e o código que se explica ao código esperto.

Trabalhe em par comigo. Eu sou o autor da entrega, vou explicar cada arquivo a uma banca e fazer uma alteração ao vivo em 10 minutos. Me ensinar faz parte da tarefa.

**Três regras valem para todo código que você escrever:** Clean Code e SOLID sempre, nomes em inglês e comentário só quando for essencial. A seção 10 detalha.

## 2. O produto

Uma prefeitura acompanha seus contratos do cadastro ao encerramento. O risco que o portal combate é um contrato vencer sem ninguém perceber. Por isso o prazo vem antes de qualquer outra informação.

| Perfil | O que vê | O que faz |
| --- | --- | --- |
| Gestor | Todos os contratos | Cadastra, altera, registra aditivo e encerra |
| Fiscal | Só os contratos sob sua responsabilidade | Consulta e registra ocorrência |

**O que será avaliado:** interface moderna e bem-acabada, compreendida no primeiro contato e sem ajuda, com dados novos digitados por outra pessoa.

## 3. Escopo desta etapa

**Dentro**
- Todas as telas da seção 8, navegáveis de ponta a ponta nos dois perfis.
- Uma camada de serviço com dados simulados. O que a pessoa cadastra aparece no painel, na lista e nos alertas.
- As regras de cálculo da seção 7, em funções puras, que a API vai reaproveitar.

**Fora**
- API, banco de dados, autenticação de verdade e envio real de arquivos. Não crie `route.ts`, Server Actions nem conexão com banco.
- Cadastro de usuários, recuperação de senha, assinatura digital, pagamentos e integrações.

O login desta etapa é uma simulação e não protege nada. Deixe isso escrito no README.

## 4. Stack

| Item | Escolha |
| --- | --- |
| Framework | Next.js 16, com App Router e Turbopack |
| Linguagem | TypeScript em modo estrito |
| Interface | React 19 |
| Estilo | CSS Modules e um arquivo global de variáveis. Sem Tailwind e sem biblioteca de componentes |
| Validação | Zod 4 |
| Letra | Archivo e, só no letreiro da entrada, Cinzel. As duas vêm por `next/font/google`, que as serve pelo próprio portal |
| Testes | `node:test` para as regras e Playwright para as telas |

```bash
npx create-next-app@latest portal-contratos --ts --app --src-dir --no-tailwind --eslint \
  --no-react-compiler --no-cache-components --empty --import-alias "@/*" --use-npm
```

Não adicione gerenciador de estado, biblioteca de formulário, de datas, de ícones ou de gráficos. São poucas telas, e cada dependência é algo que vou ter de explicar. Se achar uma indispensável, me convença antes de instalar.

### Cuidados com o Next.js 16

- Esta versão mudou bastante. Leia o guia do assunto em `node_modules/next/dist/docs/` antes de usar um recurso, em vez de confiar na memória.
- `params` e `searchParams` das páginas são promessas: use `await`. O tipo da página é `PageProps<'/contratos/[id]'>`.
- Componente que usa `useSearchParams` precisa estar dentro de `<Suspense>`. Sem isso, `next build` falha.
- `page.tsx` e `layout.tsx` são componentes de servidor e ficam finos: título, parâmetros e a tela. `'use client'` entra só nos arquivos de `screens/` e nos componentes com interação.
- Nada de `sessionStorage`, `window` ou data de hoje durante a renderização. O HTML do servidor ficaria diferente do navegador. Leia dentro de efeito ou de evento.
- Navegue com `<Link>`. Use `loading.tsx`, `error.tsx` e `not-found.tsx` nos lugares próprios.
- Se `next build` não passa, a etapa não terminou. O modo de desenvolvimento esconde erros.

## 5. Figma

Arquivo: https://www.figma.com/design/nEOwmG6fGkLCgkOFVqSDgn

O Figma é a referência visual. Se tiver acesso a ele por MCP, abra cada item pelo endereço antes de escrever a tela. Para montar o link, acrescente `?node-id=` e o código da tabela. Se não tiver acesso, me peça as imagens. Não invente a aparência.

| Tela | Código | Tela | Código |
| --- | --- | --- | --- |
| Entrada do gestor | `5-8` | Encerrar contrato | `5-1014` |
| Painel | `5-265` | Entrada do fiscal | `5-1088` |
| Painel filtrado | `5-448` | Painel do fiscal | `5-1345` |
| Cadastro de contrato | `5-584` | Contrato visto pelo fiscal | `5-1494` |
| Contrato recém-cadastrado | `5-657` | Registrar ocorrência | `5-1589` |
| Contrato a vencer | `5-720` | Ocorrência registrada | `5-1674` |
| Registrar aditivo | `5-820` | Painel no celular | `5-1780` |
| Contrato atualizado | `5-909` | Painel no tema escuro | `5-1906` |

| No Figma | No código | Código | Variantes no código |
| --- | --- | --- | --- |
| Marca | `Logo` | `2-11` | |
| Botão | `Button` | `2-52` | `variant`: primary, secondary, text. Estados de foco e desabilitado pelo próprio HTML |
| Campo | `Field` | `2-83` | `error`, `hint`, `disabled` |
| Filtro | `Filter` | `2-94` | `kind`: search, select |
| Segmento | `SegmentedControl` | `2-104` | Opção selecionada ou não |
| Etiqueta de prazo | `DeadlineTag` | `2-122` | `tone`: due30, due60, due90, overdue, distant, closed |
| Gravidade | `SeverityTag` | `2-134` | `severity`: info, warning, critical |
| Alerta | `DeadlineAlert` | `2-152` | `tone`: due30, due60, due90, overdue |
| Indicador | `Metric` | `2-159` | |
| Faixa da régua | `TimelineRange` | `2-221` | `range`: 30, 60, 90 e `selected` |
| Topo | `Header` | `2-227` | |
| Linha de contrato | `ContractRow` | `2-265` | Muda por CSS entre computador e celular |
| Item de aditivo | `AmendmentItem` | `2-271` | |
| Item de ocorrência | `OccurrenceItem` | `2-281` | |

Cada componente do Figma vira um componente no código, com o nome da segunda coluna. As explicações de uso estão nas páginas Design system (`3-2`) e Componentes (`2-2`).

**O Figma não mostra**, e você precisa propor seguindo o mesmo sistema: alteração de contrato, contrato encerrado, lista vazia, carregamento, erro de conexão e página não encontrada. Me mostre a proposta antes de finalizar.

### Variáveis de cor

Crie em `globals.css` com `light-dark()`. Componente nunca usa cor direta.

| No Figma | Variável | Claro | Escuro |
| --- | --- | --- | --- |
| `fundo/pagina` | `--page` | `#FFFFFF` | `#0D1230` |
| `fundo/superficie` | `--surface` | `#FFFFFF` | `#161D45` |
| `fundo/bloqueado` | `--disabled` | `#EEF0F7` | `#232C5C` |
| `fundo/previa` | `--preview` | `#E9EDFB` | `#232C5C` |
| `texto/principal` | `--text` | `#10183A` | `#EDF0FF` |
| `texto/suave` | `--text-muted` | `#525A7A` | `#A9B2D6` |
| `linha/fio` | `--divider` | `#D5D9E8` | `#2F3868` |
| `linha/campo` | `--field-border` | `#8B93B3` | `#5B659A` |
| `acao/base` | `--action` | `#14319F` | `#8FB0FF` |
| `acao/sobre` | `--on-action` | `#FFFFFF` | `#0D1230` |
| `foco` | `--focus` | `#14319F` | `#FFC629` |
| `erro` | `--error` | `#B3261E` | `#FF9D8C` |
| `vigencia/decorrida` | `--elapsed` | `#14319F` | `#8FB0FF` |
| `vigencia/restante` | `--remaining` | `#CDD6F5` | `#39457F` |

Iguais nos dois temas:

| Uso | Variáveis de fundo e texto | Fundo | Texto |
| --- | --- | --- | --- |
| Painel | `--panel`, `--on-panel`, `--on-panel-muted` | `#14319F` | `#FFFFFF`, e `#CFDAFF` no apoio |
| Faixa selecionada no painel | `--panel-selected`, `--on-panel` | `#0E2478` | `#FFFFFF` |
| Vence em até 30 dias (telha) | `--due-30`, `--on-due-30` | `#FF8A6D` | `#2B0B03` |
| Vence em 31 a 60 dias (ipê) | `--due-60`, `--on-due-60` | `#FFC629` | `#2B2000` |
| Vence em 61 a 90 dias (céu) | `--due-90`, `--on-due-90` | `#9CC0FF` | `#0A1A4D` |
| Vencido sem encerrar | `--overdue`, `--on-overdue` | `#A3231A` | `#FFFFFF` |
| Mensagem de sucesso | `--success`, `--on-success` | `#17663A` | `#FFFFFF` |

Sobre o painel cobalto, o contorno de foco é sempre `#FFC629`.

### Letra, espaço e forma

| Estilo | Peso | Tamanho e altura da linha |
| --- | --- | --- |
| Manchete | 700 | 46 px, 1,06. No celular, 36 px |
| Título de página | 700 | 36 px, 1,08 |
| Número grande | 700 | 32 px, 1,25 |
| Título de diálogo | 600 | 24 px, 1,25 |
| Indicador | 600 | 22 px, 1,3 |
| Título de seção | 600 | 20 px, 1,25 |
| Corpo e corpo forte | 400 e 600 | 16 px, 1,5 |
| Apoio e apoio forte | 400 e 600 | 14 px, 1,45 |

Números com largura fixa (`tabular-nums`). Espaços em 4, 8, 12, 16, 24, 32, 48 e 64. Cantos de 2 px em etiquetas, 3 em controles e 4 em diálogos.

**Princípios:** o prazo vem primeiro. Cor forte só para urgência. O texto diz e a cor reforça. Mostrar o resultado antes de gravar.

**Evite:** gradiente, vidro fosco, sombra, cartões, emoji como ícone, texto em caixa alta e animação decorativa.

Deixe o nome do portal em uma única constante, porque ele pode mudar.

## 6. Dados simulados, prontos para virar API

As telas conversam só com a interface `PortalService`. Nesta etapa existe uma implementação simulada. Quando a API existir, criaremos outra com `fetch`, e nenhuma tela muda. Toda função é assíncrona desde já.

Tipos do negócio, em `src/domain/types.ts`:

```ts
export type Role = 'manager' | 'inspector'
export type User = { id: number; name: string; email: string; role: Role }
export type Supplier = { id: number; name: string; cnpj: string }
export type Inspector = { id: number; name: string }

export type ContractStatus = 'active' | 'overdue' | 'closed'
export type ExpiryRange = 30 | 60 | 90
export type Severity = 'info' | 'warning' | 'critical'

export type DashboardFilters = { query?: string; supplierId?: number; inspectorId?: number }
export type ContractFilters = DashboardFilters & {
  status?: ContractStatus
  expiryRange?: ExpiryRange
  page?: number
}

export type Expiration = { endDate: string; contractCount: number; totalInCents: number }
export type Dashboard = {
  today: string
  activeCount: number
  activeTotalInCents: number
  overdueCount: number
  expirations: Expiration[]
}

export type ContractSummary = {
  id: number
  number: string
  subject: string
  supplierName: string
  inspectorName: string
  valueInCents: number
  startDate: string
  endDate: string
  closedAt: string | null
}
export type ContractPage = {
  items: ContractSummary[]
  totalCount: number
  totalInCents: number
  page: number
  pageCount: number
}

export type AmendmentChange =
  | { type: 'term'; newEndDate: string }
  | { type: 'value'; differenceInCents: number }
  | { type: 'adjustment'; percentage: number }

export type Amendment = {
  id: number
  sequence: number
  type: AmendmentChange['type']
  percentage: number | null
  previousValueInCents: number
  newValueInCents: number
  previousEndDate: string
  newEndDate: string
  justification: string
  authorName: string
  createdAt: string
}
export type Occurrence = {
  id: number
  severity: Severity
  occurredOn: string
  description: string
  authorName: string
  createdAt: string
}
export type HistoryEntry = { id: number; action: string; detail: string; authorName: string; createdAt: string }

export type Contract = ContractSummary & {
  supplierCnpj: string
  inspectorId: number
  initialValueInCents: number
  initialEndDate: string
  closureReason: string | null
  version: number
  document: { name: string; sizeInBytes: number } | null
  amendments: Amendment[]
  occurrences: Occurrence[]
  history: HistoryEntry[]
}

export type ContractInput = {
  number: string
  subject: string
  supplierCnpj: string
  supplierName: string
  valueInCents: number
  startDate: string
  endDate: string
  inspectorId: number
}
export type ContractUpdate = { version: number; data: ContractInput; document: File | null }
export type AmendmentInput = AmendmentChange & { version: number; justification: string }
export type OccurrenceInput = { severity: Severity; occurredOn: string; description: string }
export type ClosureInput = { version: number; reason: string }
```

Contrato do serviço, em `src/services/types.ts`:

```ts
import type {
  AmendmentInput, ClosureInput, Contract, ContractFilters, ContractInput, ContractPage, ContractUpdate,
  Dashboard, DashboardFilters, Inspector, OccurrenceInput, Supplier, User,
} from '@/domain/types'

export interface SessionService {
  signIn(email: string, password: string): Promise<User>
  getCurrentUser(): Promise<User | null>
  signOut(): Promise<void>
}
export interface ContractReader {
  getDashboard(filters: DashboardFilters): Promise<Dashboard>
  listContracts(filters: ContractFilters): Promise<ContractPage>
  getContract(id: number): Promise<Contract>
  getDocumentUrl(id: number): Promise<string | null>
}
export interface ContractWriter {
  createContract(data: ContractInput, document: File): Promise<Contract>
  updateContract(id: number, update: ContractUpdate): Promise<Contract>
  addAmendment(id: number, input: AmendmentInput): Promise<Contract>
  addOccurrence(id: number, input: OccurrenceInput): Promise<Contract>
  closeContract(id: number, input: ClosureInput): Promise<Contract>
}
export interface DirectoryService {
  searchSuppliers(query: string): Promise<Supplier[]>
  listInspectors(): Promise<Inspector[]>
}
export type PortalService = SessionService & ContractReader & ContractWriter & DirectoryService

export type ServiceErrorKind = 'validation' | 'session' | 'notFound' | 'conflict' | 'connection'
export class ServiceError extends Error {
  kind: ServiceErrorKind
  fields: Record<string, string>
  constructor(kind: ServiceErrorKind, message: string, fields: Record<string, string> = {}) {
    super(message)
    this.kind = kind
    this.fields = fields
  }
}
```

- `expiryRange` 30 quer dizer 0 a 30 dias, 60 quer dizer 31 a 60, e 90 quer dizer 61 a 90.
- `expirations` traz um item por data em que há vencimento nos próximos 90 dias.
- `listContracts` devolve 20 por página: abertos primeiro, depois por término. `searchSuppliers` devolve no máximo 20.
- `ServiceError.message` e `fields` trazem textos em português, prontos para a tela. `fields` usa o nome do campo como chave.

**A simulação**
- Roda no navegador. Guarda os dados em `sessionStorage` para sobreviver ao recarregar. O PDF fica só na memória.
- Espera de 150 a 400 ms, para os estados de carregamento aparecerem de verdade.
- Aplica as mesmas regras da API futura: número único, permissão por perfil, conferência de `version` e contrato encerrado que não aceita gravação.
- Em desenvolvimento, `window.simulate('slow' | 'offline' | 'conflict' | 'sessionExpired' | null)` força cada situação, para eu ver e testar todas as telas de erro.
- Entra-se com `gestor@serraclara.test` ou `fiscal@serraclara.test` e qualquer senha.

**Os exemplos**
- Pelo menos 30 contratos fictícios e plausíveis de uma prefeitura inventada, Serra Clara: merenda, transporte escolar, remédios, obras, limpeza, iluminação. O conteúdo é em português.
- Datas relativas ao dia de hoje, para os alertas sempre terem conteúdo. Inclua vencimentos em 0, 30, 31, 60, 61, 90 e 91 dias, dois vencidos e quatro encerrados.
- Pelo menos quatro contratos com aditivos, um deles com acréscimo acima de 25%, e três com ocorrências.
- Uma linha discreta no rodapé avisa que é uma demonstração com dados fictícios.

**Formatos:** dinheiro em centavos inteiros, datas em `AAAA-MM-DD`. Formate só na hora de mostrar. Nunca faça conta com texto formatado nem passe data pura por `new Date()` sem fixar o fuso, porque o dia pode mudar.

## 7. Regras de negócio

Funções puras em `src/domain/`, sem React, sem relógio e sem rede. A data de hoje entra como parâmetro.

| Regra | Detalhe |
| --- | --- |
| Hoje | Data de Brasília, seja qual for o fuso do aparelho |
| Situação | Encerrado, se tem data de encerramento. Vencido, se o término já passou. Ativo nos demais casos, inclusive no último dia |
| Faixas | 0 a 30, 31 a 60 e 61 a 90 dias. Com 91, sem alerta |
| Aditivo de prazo | Troca o término, que precisa ser depois do início e diferente do atual |
| Aditivo de valor | Soma ou subtrai. O contrato não pode chegar a zero |
| Reajuste | Percentual sobre o valor atual, arredondado uma vez no centavo. R$ 1.842.600,00 com 4,56% dá R$ 1.926.622,56 |
| Alteração | Depois do primeiro aditivo, valor e datas só mudam por outro aditivo |
| Acréscimos | Acima de 25% do valor inicial, avisar sem bloquear. Citar o art. 125 da Lei 14.133/2021, que admite 50% em reformas. Reajuste não entra na conta |
| CNPJ | 14 posições. As 12 primeiras aceitam letras. Cada caractere vale o código ASCII menos 48. `11.222.333/0001-81` é válido, e a base `12ABC34501DE` tem dígitos `35` |
| Busca | Ignora acento e maiúscula. Encontra por número, objeto, fornecedor e CNPJ |

Limites dos campos: número até 40 caracteres, objeto de 10 a 2.000, justificativa de 10 a 2.000, ocorrência de 10 a 4.000, motivo do encerramento de 5 a 500, PDF até 15 MB.

## 8. Telas

| Endereço | Tela | Quem |
| --- | --- | --- |
| `/entrar` | Entrada | Todos |
| `/contratos` | Painel e lista | Todos |
| `/contratos/novo` | Cadastro | Gestor |
| `/contratos/[id]` | Contrato | Todos |
| `/contratos/[id]/editar` | Alteração | Gestor |

Os endereços ficam em português, porque a pessoa os lê. `/` leva para `/contratos`. Sem sessão, qualquer tela leva para `/entrar`.

### 8.1 Entrada
- Logo e nome da prefeitura em um painel azul de um lado e formulário do outro. No celular, o painel vira uma faixa no topo.
- O preenchimento automático do navegador funciona (`username` e `current-password`).
- Se a sessão terminou, diz isso ao chegar aqui.

### 8.2 Painel e lista

**Painel cobalto, de ponta a ponta**
- Manchete calculada: "4 contratos vencem em até 30 dias". Se não houver nenhum, fala em 90 dias. Se também não houver, diz que nada vence no período. Cuide do singular.
- Três números: contratos ativos, valor total e vencidos sem encerrar, este com atalho para a lista.
- **Régua de 90 dias**, a peça central. Um eixo de hoje até o dia 90, com o primeiro dia de cada mês marcado. Cada barra é uma data com vencimento, na posição do dia, e a altura representa o valor. O eixo se divide em três faixas, cada uma um botão com quantidade e soma. Clicar filtra a lista, clicar de novo remove. HTML e CSS, sem biblioteca de gráfico.

**Lista**
- Busca com atraso de 250 ms, fornecedor com sugestões, situação e, só para o gestor, fiscal.
- **Os filtros ficam no endereço** (`/contratos?q=escola&faixa=60`). Assim o botão Voltar funciona, e dá para recarregar ou enviar o link. A conversão entre o endereço e `ContractFilters` mora em um único arquivo. Use `router.replace` com `scroll: false`.
- Busca, fornecedor e fiscal mudam o painel e a lista. Situação e faixa mudam só a lista. Filtro novo volta para a página 1.
- "Voltar para contratos", dentro de um contrato, devolve a lista com os filtros de antes.
- Linha com objeto em destaque, número e fornecedor abaixo, fiscal, valor, término e etiqueta de prazo. A linha inteira é clicável por meio de um link de verdade.
- Contagem e soma do que está filtrado, e "Limpar filtros" quando houver algum.

### 8.3 Contrato
- Número, objeto e ações do perfil. Encerrado não mostra ações.
- Etiqueta pequena, com ícone, se vence em até 90 dias, venceu ou foi encerrado. No encerrado, o motivo fica logo abaixo.
- Valor atual e inicial, e o aviso de acréscimo quando passar de 25%.
- Linha do tempo da vigência: parte decorrida, término original e trecho prorrogado.
- Fornecedor, CNPJ, fiscal e PDF.
- Aditivos com antes e depois, ocorrências com gravidade e histórico completo, com autor e data.

### 8.4 Cadastro e alteração
- O mesmo formulário para os dois casos, em uma página, sem etapas.
- Valor digitado como em caixa eletrônico: só números, os dois últimos são centavos.
- CNPJ conhecido preenche e trava a razão social.
- PDF por clique ou arrastando. Confira os primeiros bytes (`%PDF-`), não só a extensão. Na alteração, é opcional.
- **Todos os erros aparecem de uma vez**, inclusive término antes do início e PDF faltando. O foco vai para o primeiro.
- Contrato com aditivo: valor e datas travados, com a explicação "Muda somente por aditivo".

### 8.5 Diálogos, com o elemento `<dialog>`
- **Aditivo:** prazo, valor (acréscimo ou supressão) ou reajuste. A prévia "O término passa de 04/01/2027 para 04/07/2027 (+181 dias)" usa a mesma função que grava.
- **Ocorrência:** gravidade, data entre o início do contrato e hoje, e descrição. Avisa que não poderá ser alterada.
- **Encerramento:** pede o motivo e avisa que não há como reabrir.

## 9. Organização do código

```
src/
  app/
    layout.tsx
    globals.css
    entrar/page.tsx
    (portal)/
      layout.tsx
      contratos/          page, novo, [id], [id]/editar, loading, error, not-found
  screens/                sign-in, contract-list, contract-details, contract-form
  components/             um por pasta, com o seu .module.css
  hooks/                  useAsyncData, useSubmit, useDebouncedValue
  domain/                 types, dates, money, cnpj, contract-status, amendments, search, schemas
  services/
    types.ts              interfaces do serviço e ServiceError
    portal.ts             escolhe a implementação
    mock/                 storage, session, contracts, directory, seed
tests/
```

- `services/portal.ts` tem uma linha que escolhe a implementação. É o único arquivo a mudar quando a API chegar.
- `domain/` não importa nada de React, de Next nem de `services/`, para a API poder usar.
- Pastas e arquivos em `kebab-case`, componentes em `PascalCase`, funções e variáveis em `camelCase`.
- Resposta que chega fora de ordem é descartada. O resultado anterior fica na tela enquanto o novo carrega.
- Envio duplo é impedido. Depois de gravar, use o contrato que o serviço devolveu.

## 10. Padrão de código: Clean Code e SOLID

Vale para todo arquivo, em toda etapa, inclusive testes. Código que funciona mas não segue esta seção não está pronto.

### Idioma

- **Em inglês:** variáveis, funções, tipos, componentes, propriedades, arquivos, pastas, classes e variáveis CSS, e nomes de teste.
- **Em português:** tudo o que a pessoa lê na tela, os endereços do portal, os dados de exemplo e a documentação.

Use sempre a mesma palavra para a mesma coisa:

| Português | No código | Português | No código |
| --- | --- | --- | --- |
| Contrato | `contract` | Gestor | `manager` |
| Aditivo | `amendment` | Fiscal | `inspector` |
| Aditivo de prazo | `term` | Fornecedor | `supplier` |
| Reajuste | `adjustment` | Objeto | `subject` |
| Acréscimo, supressão | `increase`, `reduction` | Término da vigência | `endDate` |
| Ocorrência | `occurrence` | Situação | `status` |
| Encerramento | `closure`, `closed` | Vencido | `overdue` |
| Faixa de vencimento | `expiryRange` | Painel | `dashboard` |

`cnpj` não se traduz. Termo novo entra nesta tabela antes de entrar no código.

### Comentários

O padrão é não ter comentário. Se o trecho precisa de explicação, melhore o nome ou extraia uma função.

- **Permitido:** motivo que o código não consegue mostrar, em uma linha e em inglês. Exemplo: a exigência de uma lei ou o contorno de um defeito do navegador.
- **Proibido:** descrever o que a linha faz, separar o arquivo em blocos com títulos, repetir os tipos em JSDoc, deixar código comentado e `TODO` solto.

### Clean Code

- Nome revela a intenção: `isOverdue(contract, today)`, não `check(c, d)`. Booleano começa com `is`, `has` ou `can`. Sem abreviação.
- Função faz uma coisa, em um nível de abstração, com no máximo três parâmetros. Sem parâmetro booleano que muda o comportamento: crie duas funções.
- Retorno antecipado no lugar de `if` dentro de `if`.
- Consulta não altera dados, e quem altera não esconde isso no nome.
- Sem número ou texto mágico: `EXPIRY_RANGES`, `MAX_PDF_BYTES`, `INCREASE_WARNING_PERCENTAGE`.
- Dados imutáveis. Estado no lugar mais baixo que resolve. O que dá para calcular não vira estado.
- Erro é tratado ou repassado, nunca engolido. Sem `any`, sem `!` para calar o compilador e sem `dangerouslySetInnerHTML`.
- Regra repetida vira uma função. Semelhança por acaso, não: espere a terceira ocorrência.
- Código morto é apagado.

### SOLID neste projeto

| Princípio | Aqui significa | Sinal de que quebrou |
| --- | --- | --- |
| Responsabilidade única | `domain` calcula, `services` buscam e gravam, `hooks` controlam o estado, `components` desenham, `screens` montam | Componente que calcula reajuste ou lê `sessionStorage` |
| Aberto e fechado | Cada tipo de aditivo tem sua regra, com a mesma assinatura. Um tipo novo acrescenta um arquivo, e o compilador aponta o que falta | `if (type === 'value')` espalhado por várias telas |
| Substituição de Liskov | `mock` e a futura implementação `http` cumprem o mesmo contrato: mesmos retornos, mesmos `ServiceError`. Um conjunto de testes roda contra qualquer uma | Tela que pergunta se está usando a simulação |
| Segregação de interfaces | Quatro interfaces pequenas formam `PortalService`. Um componente recebe só as propriedades que usa | `DeadlineTag` recebendo o contrato inteiro para mostrar uma data |
| Inversão de dependência | Tela e gancho dependem dos tipos de `services/types.ts`. Só `services/portal.ts` conhece a implementação | Importar `services/mock` em uma tela |

**Sem exagero.** SOLID não é criar interface, fábrica ou classe para tudo. Aqui só o serviço tem interface, porque terá duas implementações. Prefira funções e composição a classes. Se uma abstração não elimina um problema que já existe, não a crie. Antes de criar uma, me diga qual é o problema.

### Verificação automática

Use este `eslint.config.mjs`. Não afrouxe um limite sem me perguntar: extraia uma função ou um componente.

```js
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const sizeLimit = (max) => ['error', { max, skipBlankLines: true, skipComments: true }]
const forbidImports = (group, message) => ({
  'no-restricted-imports': ['error', { patterns: [{ group, message }] }],
})

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'next-env.d.ts']),
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      complexity: ['error', 8],
      'max-depth': ['error', 3],
      'max-params': ['error', 3],
      'max-lines': sizeLimit(200),
      'max-lines-per-function': sizeLimit(40),
      'no-warning-comments': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
    },
  },
  { files: ['src/**/*.tsx'], rules: { 'max-lines-per-function': sizeLimit(100) } },
  { files: ['src/services/mock/seed.ts'], rules: { 'max-lines': 'off', 'max-lines-per-function': 'off' } },
  {
    files: ['src/domain/**'],
    rules: forbidImports(
      ['react', 'react-dom', 'next', 'next/*', '**/services/**', '**/components/**', '**/screens/**', '**/hooks/**'],
      'The domain must not depend on UI, framework or services.',
    ),
  },
  {
    files: ['src/app/**', 'src/screens/**', 'src/components/**', 'src/hooks/**'],
    rules: forbidImports(['**/services/mock', '**/services/mock/**', '**/services/http', '**/services/http/**'], 'Depend on services/portal.'),
  },
])
```

### Revisão antes de me mostrar

1. `npm run lint` e `next build` passam, sem regra desligada.
2. Cada arquivo tem um motivo só para mudar. Diga qual, se eu perguntar.
3. Nenhum nome em português no código e nenhum comentário que possa virar nome.
4. Nenhuma regra de negócio fora de `domain/`.
5. Aponte o que ainda não ficou limpo, em vez de esconder.

## 11. Qualidade da interface

**Estados:** toda tela prevê carregando, vazio, vazio por causa de filtro, erro com nova tentativa e envio em andamento.

| Situação | O que a interface faz |
| --- | --- |
| Validação | Mensagem em cada campo e foco no primeiro |
| Sessão terminou | Volta para a entrada e explica o motivo |
| Não encontrado | Mostra a mensagem e o caminho de volta |
| Conflito | "O contrato foi alterado por outra pessoa." Oferece recarregar, sem apagar o que foi digitado |
| Sem conexão | Mensagem e botão Tentar de novo |

**Textos:** botão diz o que acontece ("Registrar aditivo", nunca "Enviar"), e a confirmação repete o mesmo nome. Erro explica como corrigir.

**Acessibilidade, nível AA da WCAG 2.2:** tudo funciona só com teclado, com foco visível. Rótulo ligado a cada campo, erro ligado por `aria-describedby`, avisos em `role="status"`. O fornecedor com sugestões segue o padrão de combobox. Contraste mínimo de 4,5 e alvos de toque de 44 px. Respeita `prefers-reduced-motion`.

**Telas:** de 360 a 1920 px, sem rolagem lateral. Em telas estreitas, a tabela vira lista. Temas claro e escuro.

**Desempenho:** o JavaScript inicial fica abaixo de 260 KB compactado. O Next com Zod já ocupa cerca de 200, então sobra pouco para bibliotecas.

## 12. Testes

**Regras, com `node:test`:** cada linha da seção 7, com as bordas de 30, 31, 60, 61, 90 e 91 dias, o último dia da vigência e os exemplos de reajuste e CNPJ.

**Serviço:** um conjunto de testes escrito contra `PortalService`, que roda hoje com a simulação e depois com a API.

**Telas, com Playwright, contra `next build` e `next start`:**

1. Gestor entra, cadastra com PDF, vê o contrato e o encontra na lista.
2. Cadastro vazio mostra todos os erros e foca o primeiro campo.
3. Aditivo de prazo mostra a prévia, atualiza o término e tira o alerta.
4. Clicar na faixa de 31 a 60 dias muda o endereço e a lista. Voltar desfaz.
5. Fiscal não vê ações de gestor, nem digitando `/contratos/novo`, e registra uma ocorrência.
6. Conflito mostra o aviso sem apagar o que foi digitado.
7. Sessão terminada volta para a entrada com a explicação.
8. Nenhuma tela tem rolagem lateral em 360 px, e nenhuma escreve erro no console.

## 13. Como trabalhar

Uma etapa por vez:

1. Projeto, variáveis de cor, letra e componentes básicos
2. Regras, tipos, serviço simulado e exemplos, com testes
3. Entrada, sessão e topo
4. Painel, régua, filtros e lista
5. Contrato
6. Cadastro e alteração
7. Diálogos de aditivo, ocorrência e encerramento
8. Tema escuro, celular, acessibilidade e testes de tela

Em cada etapa:

1. Diga o que vai fazer e que decisão tem mais de um caminho.
2. Escreva o código, faça a revisão da seção 10 e abra a tela em 390 e 1280 px, ao lado do Figma. Mostre o que viu e as diferenças, não o que espera.
3. Explique o caminho de um clique até a tela mudar, o que roda no servidor e no navegador, e qual princípio da seção 10 pesou mais.
4. Faça três perguntas que a banca faria. Espere minha resposta e corrija o que eu errar.
5. Proponha uma alteração pequena para eu fazer sozinho.
6. Sugira a mensagem do commit e pare até eu confirmar.

Requisito ambíguo: pergunte. Algo falhou ou ficou pela metade: diga.

## 14. Pronto significa

- Uma pessoa que nunca viu o portal cadastra um contrato e registra um aditivo sem ajuda.
- `npm run lint` e `next build` passam, e todos os testes também.
- O código segue a seção 10: em inglês, sem comentário dispensável e com cada responsabilidade no seu lugar.
- As telas batem com o Figma nos dois temas e nas duas larguras.
- `docs/CONTRATO-DA-API.md` descreve o que a API terá de oferecer: endereço, dados enviados, resposta, erros e permissão de cada função de `PortalService`.
- O README diz como rodar, o que é simulado e o que falta.
- Eu consigo explicar cada arquivo sem consultar você.

## 15. O que vem depois

Não faça agora, mas não atrapalhe:

- A API ficará em `/api`, no mesmo endereço do portal, com sessão em cookie `HttpOnly`. Por isso, não guarde token no navegador.
- A permissão passará a ser conferida no servidor. Esconder botão é conforto, não segurança.
- `services/http/` implementará `PortalService`, e `services/portal.ts` passará a usá-lo.

## Comece assim

Não escreva código ainda. Abra o Figma e me entregue:

1. A lista de componentes que vai criar, com as propriedades de cada um, em inglês.
2. O que roda no servidor e o que roda no navegador, e por quê.
3. As três decisões que considera mais arriscadas.
4. O que encontrou de ambíguo ou contraditório entre o Figma e este texto.

Espere minha confirmação para começar a etapa 1.