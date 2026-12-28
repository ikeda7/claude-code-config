# Configuração global do Claude Code

Vale em todo projeto. O que está instalado, os scripts de sync e o histórico de
decisões ficam no repo desta config (clonado em `~/.claude`) e **não** carregam
sozinhos: leia só ao mexer nela.

- [README.md](README.md): inventário, várias máquinas, scripts de sync
- [docs/manual.md](docs/manual.md): como usar, atalhos, problemas comuns
- [docs/config-detalhes.md](docs/config-detalhes.md): hooks, plugins, MCP, decisões

## Ambiente

Sincronizado entre 3 máquinas; os dados abaixo são do PC pessoal, confira nas outras.

- Windows 11 (`win32`), Claude Code nativo; PowerShell 5.1 e Git Bash
- Node.js v24 e git. Sem tmux.
- Stacks em uso: Java/Spring, Angular/TypeScript e Flutter/Dart

## Fluxo padrão

Todo projeto segue `rules/common/fluxo-padrao.md` (sempre carregado). A skill
`fluxo` diz qual ferramenta usar em cada fase e stack, e
`skills/fluxo/catalogo.md` cobre tudo que está instalado. `/fluxo <pedido>` roda
o pipeline completo; `/fluxo init` prepara um projeto. Só tarefa grande para
para aprovação do plano.

## Regras por linguagem (`rules/<lang>/`)

Têm `paths:` e entram quando um arquivo daquele tipo é tocado. No início de uma
tarefa de código, identifique a stack pelos marcadores e **leia as regras dela
antes de editar**, só as que for usar: `coding-style.md` e `patterns.md` para
escrever, `testing.md` para testes, `security.md` em código que toca
autenticação, entrada de usuário ou banco.

| Marcador no projeto | Leia |
|---|---|
| `pom.xml`, `build.gradle`, `*.java` | `rules/java/` |
| `angular.json` | `rules/angular/` + `rules/typescript/` |
| `pubspec.yaml`, `*.dart` | `rules/dart/` |
| `tsconfig.json`, `*.ts` sem Angular | `rules/typescript/` |
| `package.json` com `react` | `rules/react/` + `rules/typescript/` |
| `requirements.txt`, `pyproject.toml` | `rules/python/` |
| `go.mod` | `rules/golang/` |
| `Cargo.toml` | `rules/rust/` |
| HTML/CSS, acessibilidade, frontend em geral | `rules/web/` |

Quando a regra da linguagem conflitar com `rules/common/`, **a da linguagem
vence**. `common/deploy-vercel.md` só entra com `vercel.json`; em projeto que
vai para a Vercel sem esse arquivo, leia-o à mão.

### Frontend web (UI, landing, tela de app)

Skills `design-taste-frontend`, `awesome-design`, `image-to-code`,
`playwright-cli` e `web-design-guidelines` (de terceiros, ver
`docs/config-detalhes.md`). Fluxo: antes de codar, `design-taste-frontend`
(+ `awesome-design` se citar marca ou não houver identidade visual, + `image-to-code`
se houver imagem); com o dev server de pé, `playwright-cli` para screenshot em
desktop e mobile antes de dizer que terminou; antes do PR, `web-design-guidelines`.
Não se aplica a backend nem a Flutter. Em Angular, tokens do `DESIGN.md` vão para o tema/SCSS.

## Hooks que bloqueiam

- **`block-no-verify`**: `git commit --no-verify`.
- **`config-protection`**: editar config de linter/formatter existente. Corrija
  o código, não afrouxe a regra.
- **`docs-sync-check`** (repo com `docs/`): segura o `Stop` uma vez se houve
  código alterado sem doc alterada. Atualize a doc ou justifique.

## Ao mudar esta config

- `settings.shared.json` é versionado; `settings.json` e `~/.claude.json` não.
- Antes de commitar: `make-shared.js` (se mudou hooks, env, model ou plugins),
  `check-fluxo.js` e `check-ascii.js`, todos em `scripts/sync/`.
- **Não** rodar `headroom init -g claude`: desliga o `/remote-control`.

## Preferências do usuário

<!-- Só preferências confirmadas pelo usuário. Nada aqui foi presumido. -->

- **Merge de PR sem perguntar** (confirmado em 2026-10-28, vale para todos os
  repositórios): não pergunte se pode mergear. Num PR que você abriu, analise
  e mergeie quando estiver pronto: sem conflito, CI verde (ou sem CI), nenhum
  thread de revisão aberto esperando resposta e o diff relido. Use o método de
  merge que o repo já usa (merge commit, se o histórico mostrar
  `Merge pull request #N`). Se faltar alguma dessas condições, resolva primeiro;
  só pare e avise quando o bloqueio não for seu de resolver.
- **Usar as skills e plugins instalados** (confirmado em 2026-10-28): antes de
  começar uma tarefa, veja se alguma skill, command ou plugin instalado cobre
  aquilo e use-o em vez de improvisar. Exemplos: skills de `superpowers` para
  brainstorming, debug sistemático e TDD; `/claude-security` (scan das
  mudanças) antes de PR que toque autenticação, entrada de usuário ou banco;
  `pr-review-toolkit` ou o reviewer da stack antes de mergear; as skills da
  tabela de stacks acima. Isso não libera delegação extra: subagents seguem
  `rules/common/agents.md`.
- **Rodar os comandos você mesmo** (confirmado em 2026-10-29, vale em todas
  as máquinas): quando a solução é um comando na máquina (instalar ferramenta,
  ajustar PATH, criar atalho, rodar script de sync), rode-o em vez de devolver
  a lista para o usuário. Só pare e avise quando o bloqueio for permissão (o
  usuário libera) ou algo que só ele consegue fazer (login interativo, tela de
  Configurações do Windows, credencial).
- **Clone de trabalho no PC pessoal** (pedido em 2026-10-29): mudanças neste
  repo são feitas em `Desktop\projects\pessoal\claude-code-config` (branch e
  PR). Depois do merge, rode `git -C ~/.claude pull` (mais o `bootstrap.ps1`, se
  mudou settings ou plugins) para a config em uso receber a mudança. Não apague
  esse clone por ser "duplicado".
- **Lembrete da nuvem** (pedido em 2026-10-28): sempre que um PR mergeado
  neste repo mudar algo que o `cloud-setup.sh` leva para a nuvem (`CLAUDE.md`,
  `rules/`, `skills/`, `agents/`, `commands/`, `scripts/`, `prompts/`,
  `contexts/`, `settings.shared.json`), termine a resposta com o lembrete de
  trocar a linha `# versao` do setup script do ambiente de nuvem, já com o
  valor novo pronto para colar: a data do dia (`2026-10-29`) ou, se já houve
  troca no mesmo dia, a próxima letra (`2026-10-28c`). Mudança só em `docs/`,
  `README.md` ou `SETUP_TODO.md` não precisa. Última versão usada: `2026-10-29`.
