# Publish HK ETA on GitHub

## Recommended: separate repository

1. Create a public GitHub repository named `hk-eta` (leave it empty).
2. Extract `HK-ETA-GitHub.zip`, open `HK-ETA-GitHub/`, and upload the **contents** of that folder to the repository root (do not upload only the ZIP).
3. Under **Settings → Pages**, choose **Deploy from a branch → main → / (root)** and save.
4. Once deployment completes, visit `https://martyhon.github.io/hk-eta/`.

If using GitHub CLI on macOS, with `gh` authenticated:

```bash
cd HK-ETA-GitHub
git init
git add .
git commit -m "Initial HK ETA PWA"
git branch -M main
gh repo create hk-eta --public --source . --remote origin --push
```

## Alternative: keep your existing exam website unchanged

Your current repository is `martyhon/carbon-exam-studio` and its root hosts another website. Copy the **whole** `HK-ETA-GitHub` folder into that repository as `hk-eta/`, preserving the existing `index.html` at the root. After committing and pushing, its Pages URL is expected to be `https://martyhon.github.io/carbon-exam-studio/hk-eta/` if the root is deployed with GitHub Pages.

## GitHub connector permission

At preparation time, GitHub rejected write access (`403 Resource not accessible by integration`) and reported no app installations. Grant the GitHub integration write access to your selected repository at <https://github.com/apps/chatgpt-codex-connector/installations/select_target> if you want ChatGPT to perform the upload directly on a later request.
