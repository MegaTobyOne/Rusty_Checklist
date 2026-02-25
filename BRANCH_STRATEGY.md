# Branch Strategy for Rusty_Checklist

This repo can use a lightweight trunk-based strategy with short-lived branches.

## Branch Types
- `main`: always deployable/stable branch.
- `feature/<short-name>`: new work (UI, behavior, tests).
- `fix/<short-name>`: bug fixes.
- `chore/<short-name>`: refactor/tooling/docs.
- `release/<version>` (optional): only if you need staged releases.

## Workflow
1. Start from updated `main`.
2. Create a short-lived branch (`feature/...`, `fix/...`, or `chore/...`).
3. Commit small changes frequently.
4. Rebase branch onto `main` before merge.
5. Merge to `main` using squash merge (recommended).
6. Delete merged branch.

## Naming Examples
- `feature/checklist-history-filter`
- `fix/export-summary-button`
- `chore/vitest-coverage`

## Merge Policy
- Require green checks before merge (`npm test`, `npm run build`).
- Prefer squash merge for clean history.
- Keep pull requests small and focused.

## Daily Commands
```bash
# update main
git checkout main
git pull --ff-only

# create feature branch
git checkout -b feature/my-change

# push first time
git push -u origin feature/my-change

# rebase before merge
git fetch origin
git rebase origin/main
```

## Recommended Commit Message Style
Use conventional commit prefixes:
- `feat:` new feature
- `fix:` bug fix
- `chore:` tooling/refactor/docs
- `test:` test changes
- `docs:` markdown/docs updates

Examples:
- `feat: add cycle history switcher`
- `fix: keep evaluation on refresh`
- `test: cover remove item confirmation flow`
