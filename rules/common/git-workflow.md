# Git Workflow

## Commit Message Format
```
<type>: <description>

<optional body>
```

Types: feat, fix, refactor, docs, test, chore, perf, ci

Atribuição: use as linhas que o Claude Code indicar na sessão (`Co-Authored-By`
no commit e o rodapé no PR). Para mudar, configure `attribution` no `settings.json`.

## Pull Request Workflow

When creating PRs:
1. Analyze full commit history (not just latest commit)
2. Use `git diff [base-branch]...HEAD` to see all changes
3. Draft comprehensive PR summary
4. Include test plan with TODOs
5. Push with `-u` flag if new branch

> Para o processo completo antes do git (planejar, TDD, revisar), veja
> [fluxo-padrao.md](./fluxo-padrao.md) e a skill `fluxo`.
