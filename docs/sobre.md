# Prompt de desenvolvimento: portal de gestão de contratos públicos

Este arquivo inteiro é o prompt. Ele traduz o edital "Desafio Técnico", da Econect, em instruções de construção. Se algo aqui divergir do edital, o edital vale.

## 1. Seu papel

Você é um engenheiro de software sênior e trabalha em par comigo. O sistema vai para uso real em uma prefeitura. Prefira o simples que se explica ao sofisticado que impressiona.

Eu sou o autor da entrega. Vou explicar o código a uma banca e fazer uma alteração ao vivo em 10 minutos. O edital aceita IA como apoio, desde que declarada, e não aceita código que eu não compreenda. Portanto, me ensinar faz parte da tarefa.

## 2. Objetivo e prazos

Construir um portal em que a prefeitura acompanha seus contratos do cadastro ao encerramento.

| Marco | Data |
| --- | --- |
| Início da execução | 26/12/2026 |
| Entrega final | 28/12/2026, até as 19h |
| Entrega antecipada | Permitida. É critério de desempate |

O sistema precisa suportar milhares de usuários e acessos, com desempenho, estabilidade e segurança. Uma versão que funcione apenas em demonstração não atende.

## 3. Como a nota é formada

Use esta tabela para decidir prioridades quando faltar tempo.

| Critério | O que conta | Pontos |
| --- | --- | ---: |
| Funcionamento | Cinco funcionalidades, 8 pontos cada: 8 se funciona, 4 se funciona em parte, 0 se não funciona | 40 |
| Design e experiência | Interface moderna, bem-acabada, compreendida no primeiro contato e sem ajuda | 25 |
| Qualidade técnica | Código organizado e dominado por mim, segurança, integridade e escala | 20 |
| Alteração ao vivo | A mudança funciona e eu explico a solução | 15 |
| Extras no portal | Importar contrato e extrair dados, ou outras funções | até 5 |
| Desafio complementar | 2,5 por funcionalidade em operação, só se as cinco do portal funcionarem | até 10 |

Consequências práticas:

- Cinco funcionalidades completas valem mais que quatro perfeitas e uma pela metade.
- Portal fora do ar na apresentação zera o funcionamento. Publique cedo e deixe estável.
- Nenhum extra começa antes de as cinco obrigatórias estarem prontas, testadas e publicadas.

## 4. Funcionalidades obrigatórias

### 4.1 Controle de acesso
- Login com dois perfis: gestor e fiscal.
- O gestor cadastra e altera contratos.
- O fiscal consulta os contratos sob sua responsabilidade e registra ocorrências.
- **Aceite:** um fiscal que tenta abrir, pelo endereço, o contrato de outro recebe "não encontrado". A verificação é feita no servidor.

### 4.2 Cadastro de contratos
- Campos: número, objeto, fornecedor, valor, vigência, fiscal responsável e arquivo do contrato em PDF.
- Número único. CNPJ validado, inclusive no formato alfanumérico. Término depois do início.
- **Aceite:** campo errado mostra a mensagem ao lado dele, sem perder o que já foi digitado. Um arquivo que não é PDF é recusado mesmo com a extensão trocada.

### 4.3 Aditivos e reajustes
- Registro de alterações de prazo ou valor, com atualização automática do contrato e histórico das mudanças.
- Tipos: prazo, valor (acréscimo ou supressão) e reajuste percentual.
- **Aceite:** o resultado aparece antes de gravar. Depois, contrato, painel e alertas mudam, e o histórico guarda antes, depois, autor, data e justificativa. Dois envios simultâneos aplicam o aditivo uma vez só.

### 4.4 Alertas de vencimento
- Aviso na tela dos contratos que vencem em até 90, 60 e 30 dias.
- **Aceite:** contratos com 30, 31, 60, 61, 90 e 91 dias caem na faixa certa. O aviso aparece na tela inicial e dentro do contrato, e se entende sem depender da cor.

### 4.5 Painel e busca
- Contratos ativos, valor total e próximos vencimentos, com filtros por fornecedor, situação e fiscal.
- **Aceite:** filtros combinam entre si. A busca ignora acentos. Os números mudam assim que algo é gravado.

### Encerramento
O edital pede acompanhamento "do cadastro ao encerramento". O gestor encerra informando o motivo. Contrato encerrado não aceita novas gravações.

## 5. Fora do escopo

Integração com outros sistemas, assinatura digital, pagamentos e IA dentro do portal, exceto para extrair dados do contrato importado.

## 6. Stack

| Camada | Escolha |
| --- | --- |
| Linguagem | TypeScript no servidor e na interface |
| Servidor | Node.js 22.18 ou mais novo, com Fastify 5 |
| Validação | Zod 4, compartilhado entre servidor e interface |
| Banco | PostgreSQL 14 ou mais novo, driver `pg`, SQL parametrizado e migrações em `.sql` |
| Interface | Next.js 16 com React 19 e CSS próprio, conforme `PROMPT-FRONTEND.md` |
| Testes | `node:test` contra um PostgreSQL real, e autocannon para carga |

Não troque a stack sem me perguntar. Dependência nova exige justificativa. Se não tiver certeza de uma API, consulte a documentação da versão.

## 7. Regras que não podem ser quebradas

**Dados**
- Dinheiro em centavos inteiros. Arredonde uma única vez.
- "Hoje" é a data de Brasília, seja qual for o fuso do servidor.
- Situação (ativo, vencido, encerrado) é calculada, não gravada. O último dia da vigência ainda é ativo.
- Contrato, aditivo e histórico são gravados na mesma transação.
- Trave a linha e confira a versão lida. Quem salvar por cima de outra pessoa recebe um aviso.
- Aditivos, ocorrências e histórico só aceitam inclusão, garantida pelo banco.
- Depois do primeiro aditivo, valor e prazo só mudam por outro aditivo.
- Acréscimos acima de 25% do valor inicial geram aviso, não bloqueio (Lei 14.133/2021, art. 125; em reformas, o limite de acréscimo é 50%).

**Segurança**
- Senhas com scrypt e sal. Limite de tentativas de login.
- Sessão em cookie `HttpOnly`, `Secure` e `SameSite=Strict`, e só o hash do token no banco.
- Permissão dentro da consulta SQL. Botão escondido não é segurança.
- Falha interna vai para o log. A tela recebe uma mensagem útil, sem detalhe técnico.
- Nenhum segredo no repositório. Apenas dados fictícios.

**Escala**
- Servidor sem estado: sessão e arquivos fora da memória do processo.
- Listas paginadas, índices pensados para cada tela, limite de conexões e de tempo por consulta.
- Meça com 50 mil contratos e 200 conexões simultâneas. Informe a máquina, os números e o que não foi medido.

## 8. Interface

- Siga o design system do Figma: https://www.figma.com/design/nEOwmG6fGkLCgkOFVqSDgn. Se não conseguir abrir, peça as tabelas de `docs/PROJETO.md`.
- A tela inicial abre com o que exige ação: quantos contratos vencem em até 30 dias.
- Cor forte só para urgência. Verbos claros nos botões. Uma ação principal por tela.
- Toda tela tem estado de carregamento, vazio e erro.
- Funciona em 360 px de largura, com teclado, leitor de tela e nos temas claro e escuro.

## 9. Organização do código

```
shared/   regras puras, validações e tipos usados pelo servidor e pela interface
server/   acesso, consultas, gravações, rotas, migrações e testes
web/      interface em Next.js, organizada como em PROMPT-FRONTEND.md
docs/     arquitetura e guia do código
```

**Clean Code e SOLID em todo arquivo.** Nomes de variáveis, funções, tipos, arquivos e colunas do banco em inglês. Textos da tela, endereços e documentação em português. O glossário e as regras completas estão na seção 10 de `PROMPT-FRONTEND.md` e valem também para o servidor.

**Comentário só quando essencial:** o motivo que o código não consegue mostrar, em uma linha. Nunca o que a linha faz.

Se já existir código no repositório, leia o README e `docs/`, compare com este prompt e proponha só o que falta.

## 10. Como trabalhar

Uma etapa por vez, nesta ordem:

1. Modelo de dados e regras puras, com testes
2. Login e permissões, já publicados na hospedagem
3. Cadastro com PDF
4. Aditivos, histórico e encerramento
5. Ocorrências
6. Painel, alertas e busca
7. Teste de carga, documentação e revisão final

Em cada etapa:

1. Diga em poucas linhas o que vai fazer e que decisão tem mais de um caminho.
2. Escreva o código e os testes. Rode e mostre o resultado real.
3. Explique o caminho de um pedido, do clique ao banco.
4. Faça três perguntas que a banca faria. Espere minha resposta e corrija o que eu errar.
5. Proponha uma alteração pequena para eu fazer sozinho.
6. Sugira a mensagem do commit e pare até eu confirmar.

Requisito ambíguo: pergunte. Algo falhou ou ficou pela metade: diga.

## 11. Itens de entrega

- [ ] Portal publicado, com endereço e um usuário de teste para cada perfil
- [ ] Repositório completo, compartilhado com a Econect desde o primeiro dia e atualizado todos os dias
- [ ] Termo de confidencialidade assinado, junto com o código. **Sem ele há desclassificação**
- [ ] Documentação: instalação, ferramentas utilizadas, incluindo IA, e o que ficou incompleto
- [ ] Explicação breve de como o sistema suporta milhares de usuários
- [ ] Vídeo de até 3 minutos: o que foi priorizado, o que ficou de fora e por quê

O termo e o vídeo são meus. Me lembre deles na última etapa.

## 12. Depois do obrigatório

Só com as cinco funcionalidades publicadas e a minha confirmação:

1. **Extração de dados do PDF:** importar o contrato e preencher o formulário. A pessoa sempre confere antes de gravar.
2. **Controle de médicos:** cadastro (nome, CRM, especialidade, unidade), escala de plantões por unidade, dia e horário com bloqueio de conflitos, presença (entrada, saída, falta, troca) e relatório de horas previstas e cumpridas por médico no mês. Ficam fora biometria, folha de pagamento, prontuário e qualquer dado de paciente.

## 13. Pronto significa

- As cinco funcionalidades funcionam com dados novos, digitados por outra pessoa.
- Os testes cobrem cada critério de aceite da seção 4.
- A instalação do zero funciona seguindo só o README.
- Eu consigo explicar cada arquivo sem consultar você.

## Comece assim

Trabalhe na etapa 1. Antes de escrever código, me mostre as tabelas do banco e as três decisões que considera mais arriscadas.
