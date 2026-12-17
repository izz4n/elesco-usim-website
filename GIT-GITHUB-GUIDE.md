# Git, GitHub & GitHub Pages: working guide for this site

A reference for editing and publishing the ELESCO FKAB USIM website by hand.

Repository: https://github.com/izz4n/elesco-usim-website
Live site: https://izz4n.github.io/elesco-usim-website/

## 1. Git: version control on your computer

Git tracks snapshots of the project folder (the **repository**). It has three areas:

- **Working tree**: the actual files you edit.
- **Staging area (index)**: what you mark for the next snapshot with `git add`.
- **History**: immutable snapshots (**commits**), each with a message and author.

A **branch** is a movable pointer to a commit. This repo uses `main`, GitHub's
default name. `master` is the older default name; Git treats them identically,
it is only a label.

A **remote** is another copy of the repo. Ours is called `origin` and points to
GitHub.

| Command | What it does |
|---|---|
| `git status` | Show changed, staged and untracked files |
| `git add -A` | Stage all changes (`git add <file>` for one file) |
| `git commit -m "message"` | Snapshot the staged changes |
| `git log --oneline` | List commits |
| `git diff` | Show unstaged changes |
| `git branch -m newname` | Rename the current branch |
| `git push` | Upload commits to `origin` |
| `git pull` | Download and merge commits from `origin` |

### Identity

Commits carry an author. This repo's local `.git/config` is set to:

- `user.name`: `izz4n`
- `user.email`: `193117372+izz4n@users.noreply.github.com`

The `+ID` noreply address links commits to the GitHub account without exposing a
real email.

### `.gitignore`

`.gitignore` tells Git never to track generated or local-only files:

```
public/
public_local/
resources/_gen/
.hugo_build.lock
.DS_Store
Thumbs.db
```

`public/` and `public_local/` are Hugo build output. They are regenerated on
every build, so they stay out of version control.

## 2. GitHub: the remote host

`git push -u origin main` uploads commits and sets `main` to track
`origin/main`, so afterwards plain `git push` and `git pull` are enough.

Authentication is handled by **Git Credential Manager**, which stores a token
after the browser sign-in. You do not need to log in on every push.

### When a push is rejected because the remote has work

If GitHub's repo already contains commits you do not have locally (for example
a README created when the repo was made), the push is rejected. Fix it by
replaying your commits on top of the remote ones:

```powershell
git pull --rebase origin main
git push
```

### GitHub CLI

`gh` is not installed on this machine. Creating repos, enabling Pages and
reading Actions logs happen on github.com. Installing GitHub CLI later is
optional but convenient.

## 3. GitHub Pages: free static hosting

GitHub Pages serves plain files: HTML, CSS, JS and images. Hugo converts
`content/`, `layouts/` and `data/` into those files in `public/`.

The pipeline is defined in `.github/workflows/deploy.yml`, a **GitHub Actions
workflow**:

1. A push to `main` starts the workflow automatically.
2. GitHub runs an Ubuntu runner that checks out the repo including the theme
   submodule (`themes/popular`, pinned to a commit of
   `Mariatta/hugo-theme-popular`), installs Hugo, and runs `hugo --minify`.
3. The built `public/` folder is uploaded as a Pages artifact.
4. `actions/deploy-pages` publishes it to GitHub Pages.

### One-time repository setting

Settings -> Pages -> Source must be **GitHub Actions**. Without it the deploy
job fails. This is configured once per repository.

The workflow token could not turn Pages on by itself, which is why the one-time
manual toggle was needed.

### `baseURL`

This is a **project page**, so the site lives under the subpath
`/elesco-usim-website/`. `hugo.toml` must therefore contain:

```toml
baseURL = "https://izz4n.github.io/elesco-usim-website/"
```

If you add a custom domain or rename the repo, update `baseURL` too, otherwise
stylesheets, images and internal links break with 404s.

## 4. Day-to-day workflow

### Preview locally

```powershell
hugo server
```

Open http://localhost:1313/elesco-usim-website/ to preview.

### Publish

1. Edit content (`content/*.md`, `data/*.yml`, `static/` for images).
2. Check what changed, then commit and push:

```powershell
git status
git add -A
git commit -m "Describe what changed"
git push
```

3. Watch the **Actions** tab:
   https://github.com/izz4n/elesco-usim-website/actions
   A green "Deploy site" run means the change is live about a minute later.
   If a run is red, click the failed step to read its log.

### Fresh clone on a new machine

The theme is a **submodule**, a pointer to another repository. Clone it with:

```powershell
git clone --recurse-submodules https://github.com/izz4n/elesco-usim-website.git
```

Then set your identity in the new clone:

```powershell
git config user.name "izz4n"
git config user.email "193117372+izz4n@users.noreply.github.com"
```

### Updating the theme

Commits show `themes/popular` as a pinned commit reference, not as the theme's
files. To move it to the latest version:

```powershell
git submodule update --remote themes/popular
git add themes/popular
git commit -m "Update Popular theme"
git push
```

### Where things live

| Path | Purpose |
|---|---|
| `hugo.toml` | Main site configuration (menus, branding, params) |
| `content/` | Pages and posts in Markdown |
| `data/` | Structured data such as leadership and partners |
| `layouts/` | Site-specific template overrides |
| `static/` | Images, icons, favicons and other static assets |
| `themes/popular/` | Theme submodule (do not edit directly; update via submodule) |
| `.github/workflows/deploy.yml` | GitHub Pages build and deploy workflow |
| `elesco-hugo.toml` | Alternate config used for a Netlify deployment |

## 5. Theme demo bar (why it shows on Pages but not localhost)

The floating "Demo" switcher at the bottom of the page comes from the theme's
`layouts/partials/demo-bar.html`. It is controlled by the `[params.demoBar]`
block in `hugo.toml`.

The template intentionally hides the bar when running under `hugo server`
(local development) and renders it only in production builds. That is why it
is invisible on localhost and visible on GitHub Pages.

To remove it from the published site, delete the whole `[params.demoBar]`
block from `hugo.toml`, from the `[params.demoBar]` line through the last
`[[params.demoBar.links]]` entry, then rebuild and push.
