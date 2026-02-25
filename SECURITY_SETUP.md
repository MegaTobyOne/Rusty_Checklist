# Security + CI Setup (before/after GitHub connection)

You can prepare everything locally first (done), then activate by pushing to GitHub.

## Already added in this repo

- `.github/workflows/ci.yml`
  - Runs tests + build + production dependency audit for `app/`.
- `.github/workflows/codeql.yml`
  - CodeQL scanning for JS/TS on push/PR + weekly schedule.
- `.github/workflows/secret-scan.yml`
  - Gitleaks secret scanning on push/PR.
- `.github/dependabot.yml`
  - Weekly dependency update PRs for npm and GitHub Actions.

## 1) Connect repo to GitHub

```bash
cd /Users/toby/Dev/Rusty_Checklist

git remote add origin <your-github-repo-url>
git push -u origin main
```

## 2) Turn on branch protections (GitHub UI)

In GitHub: `Settings` → `Branches` → `Add branch protection rule` for `main`.

Recommended rules:
- Require a pull request before merging
- Require approvals (at least 1)
- Require status checks to pass before merging
  - `CI / test-and-build`
  - `CodeQL / Analyze JavaScript/TypeScript`
  - `Secret Scan / gitleaks`
- Require branches to be up to date before merging
- Include administrators (optional but recommended)

## 3) Keep code ownership active

Make sure `.github/CODEOWNERS` has real GitHub handles/team names.

## 4) Optional local checks before push

```bash
cd app
npm test
npm run build
npm audit --omit=dev --audit-level=high
```

## 5) Optional next hardening steps

- Add an OWASP ZAP baseline workflow once you have a deployed URL.
- Add Semgrep in CI for additional static rules.
- Enable GitHub secret scanning and Dependabot alerts in repo Security settings.
