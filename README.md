# Portal de contratos

Portal da Prefeitura de Serra Clara (fictícia) para acompanhar o prazo e o valor dos contratos públicos. O gestor cadastra contratos e usuários, altera, registra aditivos e encerra. O fiscal acompanha os contratos sob sua responsabilidade e registra ocorrências.

Esta etapa tem só a interface. Os dados são simulados e ficam no navegador.

> **O login é uma simulação e não protege nada.** As contas de demonstração aceitam qualquer senha, e quem abre as ferramentas do navegador vê e muda todos os dados. Não digite informação real.

## Como rodar

Precisa do Node.js 22.18 ou mais novo.

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>, escolha o perfil em "Entrar como" e use qualquer senha. O e-mail de demonstração já vem preenchido:

| Perfil | E-mail |
| --- | --- |
| Gestor de contratos | `gestor@serraclara.test` |
| Fiscal de contratos | `fiscal@serraclara.test` |

## Verificações

| Comando | O que faz |
| --- | --- |
| `npm run lint` | Confere o estilo e os limites de tamanho e complexidade |
| `npm run typecheck` | Confere os tipos |
| `npm test` | Testa as regras de cálculo e o serviço simulado |
| `npm run test:e2e` | Gera a versão final e testa as telas no Chromium |

Antes do primeiro `test:e2e`, instale o navegador com `npx playwright install chromium`.

## O que é simulado

- **Dados.** Os 34 contratos de exemplo são criados a partir da data de hoje, para sempre haver prazos perto do fim. O que você cadastra fica no `sessionStorage`: sobrevive ao recarregar e some ao fechar a aba.
- **Usuários.** Quem o gestor cadastra em "Realizar cadastro" entra com o e-mail cadastrado, no perfil certo e com a senha que o gestor digitou ou gerou, enquanto a aba estiver aberta.
- **PDF.** O arquivo enviado fica só na memória e abre até a página ser recarregada. Os contratos de exemplo mostram o nome do arquivo, mas não há arquivo para abrir.
- **Rede.** Cada resposta demora de 150 a 400 ms, para as telas de carregamento aparecerem.

Para ver as telas de falha, use o console do navegador com `npm run dev`:

```js
window.simulate('slow')           // respostas de 4 segundos
window.simulate('offline')        // sem conexão
window.simulate('conflict')       // outra pessoa alterou o contrato
window.simulate('sessionExpired') // sessão terminada, até entrar de novo
window.simulate(null)             // volta ao normal
```

## Menus

Tudo fica no botão "☰ Menu", no canto do cabeçalho.

| Menu | Gestor | Fiscal |
| --- | --- | --- |
| Painel: resumo, gráfico do que vence em 90 dias e os prazos mais próximos | Sim | Sim |
| Contratos: lista com abas Todos, Vencidos, Até 30, 31 a 60 e 61 a 90 dias | Sim | Só os seus |
| Cadastrar contrato | Sim | Não |
| Realizar cadastro: gestor ou fiscal, com a lista de quem usa o portal | Sim | Não |
| Modo escuro ou claro e Sair | Sim | Sim |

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

## O que falta

- A API, o banco de dados, a autenticação e o armazenamento dos arquivos. O que a API precisa oferecer está em [docs/CONTRATO-DA-API.md](docs/CONTRATO-DA-API.md), e o prompt para construí-la, em [docs/back-end.md](docs/back-end.md).
- A permissão conferida no servidor. Hoje a interface e a simulação escondem o que o perfil não pode fazer, e isso não é segurança.
- Senha de verdade, guardada com hash, e a forma de trocar e recuperar a senha de cada usuário.
- CNPJ com letras no cadastro. O campo aceita só números, mas a regra em `src/domain/cnpj.ts` já valida o formato novo.

O calendário dos campos de data segue o idioma do navegador. Em um navegador em inglês, a data aparece como `mm/dd/yyyy` nesses campos.
