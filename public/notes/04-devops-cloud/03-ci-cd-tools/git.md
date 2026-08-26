# Git

> A distributed version-control system that records snapshots of your project so you can branch, merge, and collaborate without overwriting history.

**Git** tracks changes to files in a repository. Every meaningful change can become a **commit** — a snapshot with metadata (author, message, parent commit). Unlike a single shared server-only VCS, every clone has a full copy of history. Remotes (often hosted later on GitHub/GitLab) are just other repositories you sync with via **push** / **pull**.

In plain terms: Git is the undo history, time machine, and collaboration ledger for your codebase — local first, sync when you choose.

Related: [[00_CI_CD_Fundamentals]] · [[Github_Actions]] · [[04_DevOps_Cloud/00_MOC|DevOps MOC]]

---

## What problem it tends to solve

Without version control, “the real copy” lives on someone’s laptop or a shared folder. Overwrites are silent, experiments destroy working code, and “what changed last week?” is guesswork.

| Pain | How Git helps |
| ---- | ------------- |
| Lost or overwritten work | History of commits you can revisit |
| Fear of trying a big change | Branches isolate experiments |
| “Which version is in prod?” | Tags / commit SHAs identify exact snapshots |
| Collaboration conflicts | Merge (or rebase) integrates divergent lines of work |

Git does **not** deploy software or run tests — that is [[00_CI_CD_Fundamentals|CI/CD]]. It is the **source of truth** those pipelines usually listen to.

---

## Mental model — three areas + history

Git constantly juggles three places for your files, plus the commit graph:

| Area | What it is |
| ---- | ---------- |
| **Working tree** | Files you edit on disk (the project folder) |
| **Staging area (index)** | What will go into the *next* commit (`git add`) |
| **Repository (commits)** | Immutable snapshots stored under `.git` |
| **Remote** | Another repo’s commit history you fetch/push (e.g. `origin`) |

```text
  edit files          git add           git commit
Working tree  ──────► Staging  ──────►  Local commits (.git)
                                              │
                                    git push  │  git pull / fetch
                                              ▼
                                         Remote (origin)
```

> [!important] Commit ≠ save file
> Saving in the editor updates the working tree only. **`git commit`** records a snapshot of whatever is **staged**. Unstaged edits are not in that commit.

---

## The `.git` directory (high level)

When you `git init` or `clone`, Git creates a hidden **`.git/`** folder at the repo root. That folder *is* the repository database; the rest of the project is the working tree.

You rarely edit `.git` by hand. Conceptually it holds:

| Piece | Role |
| ----- | ---- |
| **Objects** | Blobs (file contents), trees (directories), commits, tags — content-addressed by hash |
| **Refs** | Pointers to commits: branches (`refs/heads/main`), tags, remotes |
| **HEAD** | “Where I am now” — usually a pointer to the current branch |
| **Index** | The staging area (what `git add` updates) |
| **Config** | Local repo settings (remotes, user overrides, etc.) |

A **commit** stores: tree (snapshot of the project), parent commit(s), author, message, and a SHA hash of that metadata. Branches are movable labels pointing at a commit — not copies of the whole project.

Deleting `.git` destroys history for that folder (the files may remain, but Git no longer tracks them). Copying the project *including* `.git` copies the full history.

---

## Core vocabulary

| Term | Meaning |
| ---- | ------- |
| **Repository (repo)** | Project + `.git` history |
| **Commit** | Snapshot + message + parent link(s) |
| **Branch** | Named pointer to a commit; diverges as you commit |
| **Checkout / switch** | Put working tree (and HEAD) on a branch or commit |
| **Merge** | Combine two lines of history into one commit (or fast-forward) |
| **Remote** | Named URL of another repo (`origin` by convention) |
| **Clone** | Copy a remote repo (history + working tree) to your machine |
| **Push** | Send local commits to a remote |
| **Pull** | Fetch remote commits and integrate into your current branch |

---

## Essential commands

### Create or copy a repo

```bash
git init                        # new repo in current directory (creates .git)
git clone <url> [folder]        # copy remote repo + set origin
```

`clone` does the common setup in one step: download history, check out the default branch, and register `origin`.

### See state

```bash
git status                      # working tree + staging vs last commit
git log --oneline --graph --decorate   # history overview
git diff                        # unstaged changes
git diff --staged               # staged vs last commit
```

`status` is the map: what is modified, what is staged, whether you are ahead/behind the remote.

### Stage and commit

```bash
git add <file>                  # stage specific paths
git add .                       # stage all changes in this tree (use carefully)
git commit -m "Explain why"     # create commit from staging area
```

Good commit messages describe **why** the change exists, not only **what** files moved. Staging lets you craft a commit from part of your edits instead of dumping the whole working tree.

### Branches and checkout

```bash
git branch                      # list local branches
git branch <name>               # create branch at current commit
git switch <name>               # move HEAD + working tree to branch (modern)
git checkout <name>             # older equivalent for switching branches
git checkout -b <name>          # create + switch (classic)
git switch -c <name>            # create + switch (modern)
```

`checkout` historically did two jobs: switch branches **and** restore files. Prefer `git switch` for branches and `git restore` for discarding/restoring file contents when your Git is recent enough — less ambiguity.

Detached HEAD (checking out a raw commit SHA) means you are not on a branch; new commits can get “lost” unless you create a branch there. Prefer working on a named branch.

### Merge

```bash
git switch main
git merge <feature-branch>      # bring feature-branch into current branch
```

| Outcome | What happened |
| ------- | ------------- |
| **Fast-forward** | `main` simply moved forward — no merge commit needed |
| **Merge commit** | Histories diverged; Git creates a commit with two parents |
| **Conflict** | Same lines changed on both sides — you edit, `git add`, then `git commit` (or `git merge --continue`) |

Merge integrates histories; it does not delete the feature branch unless you do that separately.

### Sync with a remote

```bash
git remote -v                   # show remotes
git fetch origin                # download remote commits (no merge yet)
git pull                        # fetch + integrate into current branch (often merge)
git push -u origin <branch>     # publish branch; -u sets upstream tracking
git push                        # push current branch to its upstream
```

| Command | Effect on your branch |
| ------- | --------------------- |
| `fetch` | Updates remote-tracking refs only (`origin/main`); working tree unchanged |
| `pull` | `fetch` + merge (or rebase, if configured) into the branch you are on |
| `push` | Uploads your commits; rejected if remote has commits you lack — `pull`/`fetch`+merge first |

> [!important] Pull before push when collaborating
> If someone else pushed to the same branch, your push is rejected until you integrate their commits. That protects the remote from silent history overwrites (force-push is a separate, sharper tool — leave it for a later note).

---

## A minimal happy path

```bash
git clone <url>
cd <repo>
git switch -c feature/add-login   # or: git checkout -b feature/add-login

# ... edit files ...
git status
git add path/to/file
git commit -m "Add login form validation"

git push -u origin feature/add-login

# later, on main:
git switch main
git pull
git merge feature/add-login
git push
```

Same ideas power PR-based workflows on hosting sites; the Git mechanics (branch, commit, push, merge) stay the same.

---

## What this note leaves out (on purpose)

Rebase, cherry-pick, stash, reflog, submodules, hooks, `git reset` modes, signing commits, and hosting-specific flows (PRs, Actions) — add those as focused follow-ups. Pipeline theory sits in [[00_CI_CD_Fundamentals]]; hosted automation in [[Github_Actions]].

---

## Related notes

- [[00_CI_CD_Fundamentals]] — why commits/PRs trigger pipelines
- [[Github_Actions]] — automation on top of Git events (hosting-specific)
- [[Linux_Commands]] — shell context for running Git
- [[04_DevOps_Cloud/00_MOC|DevOps & Cloud Master Roadmap]]
