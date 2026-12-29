# Kageborn Wiki — maintainer guide

1. Create a separate public repository named `kageborn-wiki` on GitHub.
2. Extract this archive into the local repository folder (including hidden `.github` and `.gitignore`). Commit and push to `main` using GitHub Desktop.
3. On GitHub, open Settings → Pages → Build and deployment → Source → GitHub Actions. If the first workflow ran before setup, rerun it in Actions.
4. Open the URL shown in Settings → Pages after a successful deployment.
5. To update an article, edit its Markdown file under `docs/`, commit and push. The workflow rebuilds the site. Add new pages to `mkdocs.yml`.

Optional local preview: `py -m pip install -r requirements.txt`, then `py -m mkdocs serve` from this folder.

Editorial checklist: verify features in the actual game before marking them live; distinguish planned systems and test values; never copy private design formulas, credentials, staff tooling or player records into this public repo. Update navigation and related articles when mechanics change.

Source basis: project foundation 00, 03–08, canon 15–18 and combat 20 (V1.1). Later project decisions inform the public wording where available. Conflicting or unverified training caps, criminal-action rules, currency details and exact timings are deliberately omitted pending verification. No live repository or game build was inspected. Theme colors are provisional; no logo or art is bundled. Deployment workflow is supplied but has not been run on GitHub.
