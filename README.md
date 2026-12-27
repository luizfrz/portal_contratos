<p align="center">
  <img alt="" src="public/logo.png" width="120" />
</p>

<h1 align="center">Portal de contratos</h1>

<p align="center">
  Os contratos de uma prefeitura, do cadastro ao encerramento.
</p>

<p align="center">
  <a href="https://portal-contratos-prefeitura.vercel.app"><strong>Abrir o portal</strong></a> ·
  <a href="https://github.com/luizfrz/portal_contratos_api">Repositório da API</a>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Zod" src="https://img.shields.io/badge/Zod-4-3E67B1?logo=zod&logoColor=white" />
  <img alt="Archivo" src="https://img.shields.io/badge/Archivo-Fonte-4285F4?logo=googlefonts&logoColor=white" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-22-5FA04E?logo=nodedotjs&logoColor=white" />
  <img alt="ESLint" src="https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white" />
  <img alt="Playwright" src="https://img.shields.io/badge/Playwright-1.66-2EAD33" />
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-Hospedagem-000000?logo=vercel&logoColor=white" />
</p>

Portal da Prefeitura de Serra Clara (fictícia) para acompanhar o prazo e o valor dos contratos públicos. O gestor cadastra contratos, empresas e usuários, altera, registra aditivos e encerra. O fiscal acompanha os contratos sob sua responsabilidade e registra ocorrências.

Os contratos e as pessoas de exemplo são fictícios.

## O que o portal faz

- **Controle de acesso:** o gestor administra tudo, e o fiscal só vê os contratos dele.
- **Cadastro de contratos:** com o PDF anexado e o erro ao lado de cada campo.
- **Aditivos e reajustes:** mostra o resultado antes de gravar e guarda o histórico.
- **Alertas de vencimento:** separa o que vence em até 30, 60 e 90 dias.
- **Painel e busca:** contratos ativos, valor total e filtros por fornecedor, situação e fiscal.

## Como funciona

```mermaid
flowchart LR
  gestor([Gestor]) --> portal
  fiscal([Fiscal]) --> portal
  subgraph vercel [Vercel]
    portal["Portal<br/>Next.js e React"] -->|"/api"| api["API<br/>Fastify"]
  end
  api --> banco[("PostgreSQL<br/>Neon")]
```

O navegador só conversa com o portal, que repassa à API tudo o que começa com `/api`. A API confere a sessão e o perfil em cada pedido, e só ela acessa o banco. Ela fica em outro repositório, [`portal_contratos_api`](https://github.com/luizfrz/portal_contratos_api).

## Como rodar

Precisa do Node.js 22.18 ou mais novo.

1. Ligue a API, seguindo o [README dela](https://github.com/luizfrz/portal_contratos_api#como-instalar).
2. Nesta pasta, rode:

```bash
npm install
cp .env.example .env
npm run dev
```

No seu computador, o `.env` precisa só de `API_URL`, o endereço da API. A senha do banco fica na API e nunca aqui.

Abra <http://localhost:3000>, escolha o perfil em "Entrar como" e use a senha definida em `SEED_PASSWORD`, no `.env` da API. O e-mail de demonstração já vem preenchido:

| Perfil | E-mail |
| --- | --- |
| Gestor de contratos | `gestor@serraclara.test` |
| Fiscal de contratos | `fiscal@serraclara.test` |

## Publicar na Vercel

Publique a API primeiro, seguindo ["Publicar na Vercel"](https://github.com/luizfrz/portal_contratos_api#publicar-na-vercel) no README dela. Depois importe este repositório e cadastre as variáveis:

| Variável | Valor |
| --- | --- |
| `API_URL` | O endereço de produção da API, como `https://sua-api.vercel.app` |
| `PORTAL_SECRET` | O mesmo texto cadastrado na API. Com ele, a API sabe o IP de quem erra a senha |

Se mudar uma delas, publique de novo.

## Verificações

| Comando | O que faz |
| --- | --- |
| `npm run lint` | Confere o estilo e os limites de tamanho e complexidade |
| `npm run typecheck` | Confere os tipos |
| `npm test` | Testa as regras de cálculo e a simulação |
| `npm run test:e2e` | Gera a versão final e testa as telas no Chromium, com uma API e um banco de teste |

Antes do primeiro `test:e2e`, instale o navegador com `npx playwright install chromium`. A pasta `portal-virgente-api` precisa estar ao lado desta, com o `.env` pronto. Seus dados não são tocados.

O endereço da API fica gravado na versão final. Rode `npm run build` antes de `npm start`, principalmente depois do `test:e2e`.

## A simulação

`src/services/mock` imita a API na memória. As telas não a usam mais. Ela continua como referência: os mesmos testes, em `tests/service/portal-contract.ts`, rodam contra ela e contra a API real. Os dados de exemplo da API também saem dali.

## Menus

Tudo fica no botão "☰ Menu", no canto do cabeçalho.

| Menu | Gestor | Fiscal |
| --- | --- | --- |
| Painel: resumo, gráfico do que vence em 90 dias e os prazos mais próximos | Sim | Sim |
| Contratos: lista com abas Todos, Vencidos, Até 30, 31 a 60 e 61 a 90 dias | Sim | Só os seus |
| Cadastrar contrato | Sim | Não |
| Empresas: cadastrar, pesquisar, editar e apagar | Sim | Não |
| Realizar cadastro: gestor ou fiscal, com a lista de quem usa o portal, para editar, criar nova senha e apagar | Sim | Não |
| Trocar senha | Sim | Sim |
| Modo escuro ou claro e Sair | Sim | Sim |

A senha definida em "Realizar cadastro" é provisória. No primeiro acesso, a pessoa cria a própria senha antes de ver qualquer dado.

Quem esquece a senha pede uma nova a um gestor, no botão de chave da mesma lista. Ela também é provisória. Tenha pelo menos dois gestores, porque ninguém cria uma nova senha para si mesmo sem saber a atual.

Em "Cadastrar contrato", o gestor pesquisa uma empresa já cadastrada ou cadastra uma nova ali mesmo.

## Assinatura do PDF

Dentro do contrato, o gestor e o fiscal responsável assinam o PDF, que abre na mesma janela. Cada um escreve a assinatura com o dedo ou o mouse, ou digita o nome que está no cadastro, e confirma com a própria senha. A assinatura aparece na página do contrato e em "PDF com as assinaturas", uma cópia com uma folha de assinaturas no fim. O arquivo original não é modificado. Se ele for protegido, a folha vem em um PDF separado. O portal guarda quem assinou, quando e o código SHA-256 do arquivo. Se o PDF for trocado, a tela avisa que a assinatura era do arquivo anterior.

É uma assinatura eletrônica interna, feita no próprio portal, sem serviço externo. **Não é assinatura digital com certificado ICP-Brasil**, e o aceite dela em contratos reais depende de norma da prefeitura. Ela não protege contra quem tenha acesso total ao banco de dados.

## O que não se apaga

Contrato não se apaga, só se encerra, porque o histórico precisa continuar completo. Empresa com contrato e fiscal de contrato em aberto também não podem ser apagados.

O botão "Modo escuro" ou "Modo claro" guarda a escolha em um cookie. Sem escolha, vale o tema do aparelho.

## Estilo

As telas usam [Tailwind CSS 4](https://tailwindcss.com), com as classes direto nos componentes. As cores, os tamanhos de título e os pontos de quebra ficam em `src/app/globals.css`, no bloco `@theme`. As cores padrão do Tailwind foram retiradas, então só existem as do projeto, cada uma com a versão clara e a escura.

O gráfico do painel é HTML e CSS, sem biblioteca.

## Onde fica cada coisa

| Pasta | Responsabilidade |
| --- | --- |
| `src/domain` | Regras de cálculo e validação, em funções puras |
| `src/services` | Busca e gravação. `portal.ts` é o único arquivo que escolhe a implementação |
| `src/hooks` | Estado: carregamento, envio, endereço, sessão |
| `src/components` | Peças da interface, que recebem dados por propriedade |
| `src/screens` | Telas, que juntam serviço, estado e peças |
| `src/app` | Endereços do Next.js |
| `tests` | Regras (`domain`), serviço (`service`) e telas (`e2e`) |

## Ferramentas

- Next.js, React e Tailwind CSS
- Zod, para validar os dados
- ESLint, `node:test` e Playwright
- **Inteligência artificial:** o Claude Code foi usado para escrever código, testes e documentação. O portal em si não usa IA

## O que falta

- Recuperar a senha esquecida por e-mail. Hoje, um gestor cria uma provisória.
- Importar o PDF do contrato e extrair os dados.

O calendário dos campos de data segue o idioma do navegador. Em um navegador em inglês, a data aparece como `mm/dd/yyyy` nesses campos.
