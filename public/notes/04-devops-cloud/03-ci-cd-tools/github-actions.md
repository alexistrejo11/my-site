# GitHub Actions

> Event-driven automation on GitHub — YAML describes *when* something runs and *what* happens on a fresh machine in the cloud.

**GitHub Actions** is GitHub's CI/CD system. A workflow file under `.github/workflows/` reacts to repo events (`push`, `pull_request`, `schedule`, …), provisions a **runner** (usually a clean VM), and executes **jobs** made of **steps**. The unit of reuse is an **action** (`uses:`); the unit of shell work is `run:`.

In plain terms: instead of you manually running `pytest`, building a Docker image, and SSHing into a server every time you finish a feature, you describe those steps once in a YAML file. GitHub then does them for you automatically, on GitHub's own computers, every time something happens in your repo (like a push or a pull request).

Related: [[Git]] · [[01_Containers/Docker/00_Docker_MOC|Docker]] · [[04_DevOps_Cloud/00_MOC|DevOps MOC]]

---

## What problem it tends to solve

Before automation like this existed, teams would test and deploy manually — someone would run the test suite on their own laptop, then SSH into a server and copy files over, hoping they didn't forget a step or leave stale code behind. That process is slow, inconsistent between people, and easy to mess up under deadline pressure. GitHub Actions exists to remove the "someone has to remember to do this by hand" part.

| Pain | How Actions helps |
| ---- | ----------------- |
| Manual test/build/deploy on every change | Same steps run on every push/PR |
| "Works on my machine" CI | Fresh runner each job — no leftover laptop state |
| Forgotten releases | Triggers + optional Environments gate production |
| Copy-pasted scripts across repos | Reusable workflows / composite actions |

That "works on my machine" row deserves a beat of explanation: your laptop has all sorts of installed tools, cached files, and environment quirks that a teammate's laptop (or the production server) doesn't have. Code that "works" for you might silently rely on one of those quirks. A runner is a brand-new, disposable machine every single time, so if your code passes there, you have real confidence it'll behave the same way anywhere else too.

It does **not** replace good tests, solid packaging ([[01_Containers/Docker/00_Docker_MOC|Docker]]), or a deploy target strategy ([[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]], cloud VMs). It standardizes **when and how** those steps run — it doesn't write your tests or design your architecture for you.

---

## Mental model

Before the table, it helps to have one sentence for each concept, because these words get reused constantly and mixing them up is the #1 source of confusion for beginners:

- A **workflow** is the whole recipe (one `.yml` file).
- An **event** is the trigger that starts the recipe (someone pushed code).
- A **job** is one "chunk" of the recipe that runs on its own machine.
- A **step** is one line item inside that chunk — either "run this action someone else wrote" or "run this shell command."
- An **action** is a pre-packaged, reusable step — like a library function, but for CI steps (checking out code, setting up Node.js, logging into Docker).
- A **runner** is the actual computer executing all of this.

| Concept | Meaning |
| ------- | ------- |
| **Workflow** | One YAML file = one automation definition |
| **Event** | What starts the workflow |
| **Job** | Steps on **one** runner; jobs are parallel unless linked with `needs:` |
| **Step** | One `uses:` (action) or `run:` (shell) |
| **Action** | Reusable packaged steps (`actions/checkout`, `actions/setup-node`) |
| **Runner** | Machine/OS: `ubuntu-latest`, `windows-latest`, `macos-latest`, or self-hosted |
| **Artifact** | Output kept for download / later jobs |
| **Cache** | Dependency reuse across runs (speed) |

> [!important] Isolation rule
> Every **job** starts on a **new empty VM**. Jobs do not share a filesystem. Any job that needs the repo must call `actions/checkout`. Pass small values via job **outputs**; pass files via **artifacts**.

That isolation rule trips up nearly everyone at first, so it's worth sitting with. It's tempting to assume that if job A downloaded your code and installed dependencies, job B (which runs right after) will still have all of that. It won't — job B is a completely separate, freshly-booted machine that has never seen your repository. This is a deliberate design choice: it guarantees every job runs in a clean, predictable environment instead of accumulating leftover state from previous runs that could hide bugs.

```text
Event
  ├─ job: test   ──┐
  ├─ job: lint   ──┼─ parallel by default
  └─ job: build  ←─┘  waits with needs: test
         │
         ▼
      job: deploy
```

Jobs without a `needs:` relationship to each other run **at the same time**, on separate machines, to save time. `test` and `lint` above don't depend on each other's results, so GitHub fires them off in parallel. `build`, on the other hand, explicitly says "wait for `test` to finish successfully first" — that's what `needs: test` does.

---

## File layout

```text
repo/
└── .github/
    └── workflows/
        ├── ci.yml
        └── deploy.yml
```

GitHub only loads workflows from that directory. One file per workflow; many workflows per repo.

This is a strict convention, not a suggestion — GitHub literally will not look anywhere else. If you put a workflow file at `.github/ci.yml` instead of `.github/workflows/ci.yml`, GitHub Actions will silently ignore it. You're also free to split responsibilities across multiple files (one for tests, one for deploys, one for a nightly cleanup job) rather than cramming everything into a single file — both approaches are valid, it's a matter of how you want to organize things as the project grows.

---

## Anatomy of a workflow

A workflow answers **name / when / where / how**:

```yaml
name: CI # NAME

on: # WHEN DOES THIS RUN
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:  # WHAT JOBS ARE RUN
  job-id:
    runs-on: ubuntu-latest # WHERE IT RUNS
    steps:  # HOW IT RUNS
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5 
        with:
          python-version: "3.12"
      - run: |
          pip install -r requirements.txt
          pytest
```

Walking through this line by line: `name` is just a label — it's what shows up in the "Actions" tab of your repo on GitHub's website, purely for humans to recognize the workflow at a glance. `on` defines the trigger conditions. `jobs` is a dictionary — `job-id` here is a name you make up yourself (like `test` or `build`), and everything under it describes that one job. `runs-on` picks which flavor of virtual machine to boot up. `steps` is an ordered list, executed top to bottom, and if any step fails, the whole job stops and is marked as failed (later steps in that job won't run, unless you explicitly configure otherwise).

Execution: matching event → provision runner → steps top-to-bottom on that VM → job fails if a required step fails. Later steps see earlier installs **within the same job only** (tying back to the isolation rule above — that's why "within the same job only" matters so much).

---

## Triggers (`on:`)

The `on:` block is essentially answering the question "under what circumstances should GitHub even bother running this workflow?" Getting this right matters for both correctness (you don't want to deploy on every tiny doc change) and cost/speed (unnecessary runs waste build minutes and slow down your feedback loop).

```yaml
on:
  push:
    branches: [main]
    paths: ['src/**', 'package.json']
  pull_request:
    branches: [main]
    types: [opened, synchronize, reopened]
  schedule:
    - cron: '0 3 * * *'
  workflow_dispatch:
  release:
    types: [published]
```

| Trigger | Typical use |
| ------- | ----------- |
| `pull_request` | CI before merge |
| `push` to `main` | Build / deploy after merge |
| `paths` / `paths-ignore` | Skip runs for unrelated file changes |
| `schedule` | Nightly builds, audits |
| `workflow_dispatch` | Manual re-run without a new commit |
| `release` | Publish on GitHub Release |

A couple of these are worth unpacking further. `schedule` uses standard **cron syntax** — `0 3 * * *` reads as "at minute 0, hour 3, every day, every month, every day of the week," i.e. 3:00 AM UTC daily. This is handy for things that don't need to happen on every push, like a nightly security scan. `workflow_dispatch` adds a manual "Run workflow" button in the GitHub UI — useful for re-triggering a deploy of the exact same code without needing to make an empty commit just to fire off the pipeline again.

Prefer explicit triggers over "run on everything." A workflow that fires on every possible event is harder to reason about and burns through your Actions minutes faster than necessary.

---

## Contexts & expressions (`${{ }}`)

YAML by itself is just static text — it can't know what commit triggered the run, or what secret value to use. **Contexts** are how GitHub injects dynamic, runtime information into your otherwise-static YAML file. Any time you see `${{ ... }}`, think of it as "fill this in with a real value at run time."

Runtime values come from **contexts**:

| Context | Example | Provides |
| ------- | ------- | -------- |
| `github` | `${{ github.sha }}` | Commit, ref, event, actor |
| `secrets` | `${{ secrets.DB_PASSWORD }}` | Encrypted secrets |
| `vars` / `env` | `${{ vars.REGION }}` | Non-secret config / env |
| `needs` | `${{ needs.build.outputs.tag }}` | Prior job outputs |
| `matrix` | `${{ matrix.node-version }}` | Current matrix value |

`github.sha` for example resolves to the exact commit hash that triggered this run — useful for tagging a Docker image so you always know exactly which commit produced it. The `if:` field on a job or step is written using this same expression syntax, and it's how you build conditional logic — "only run this if X is true":

Gate deploy to pushes on `main` (not PRs):

```yaml
deploy:
  if: github.event_name == 'push' && github.ref == 'refs/heads/main'
  runs-on: ubuntu-latest
  steps:
    - run: ./deploy.sh
```

Read that `if:` line as: "only run this job if the event that triggered the workflow was a push, AND that push landed on the main branch." Without this guard, a `deploy` job would also try to run on every pull request — which you almost never want, since a PR isn't merged/approved code yet.

---

## Job dependencies & outputs

By default, GitHub Actions assumes jobs are independent and races them in parallel to save time. `needs:` is the keyword that turns that default off for a specific job and says "don't start me until this other job has finished successfully."

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm test

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm run build

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - run: ./deploy.sh
```

If `test` fails, `build` and `deploy` are skipped — that chain is the CI safety net. This is the mechanical heart of "continuous integration protects your deploys": a broken test suite physically blocks the pipeline from reaching the deploy step, so you can't accidentally ship broken code even if you wanted to.

**Outputs** move small strings between jobs (`$GITHUB_OUTPUT`). Since jobs run on separate machines and can't share memory or files directly, outputs are the sanctioned way to pass a small piece of information — like a version tag or a computed value — from one job to the next:

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    outputs:
      image-tag: ${{ steps.meta.outputs.tag }}
    steps:
      - id: meta
        run: echo "tag=v1.2.3" >> "$GITHUB_OUTPUT"

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - run: echo "${{ needs.build.outputs.image-tag }}"
```

The `id: meta` on the step is what lets you refer back to that specific step's output later (`steps.meta.outputs.tag`). Then the job itself re-exposes that value at the job level (`outputs: image-tag: ...`) so that *other* jobs, not just other steps in the same job, can read it via `needs.build.outputs.image-tag`. Two layers of "outputs" — one for steps-within-a-job, one for jobs-within-a-workflow.

---

## Matrix builds

Sometimes you don't want to run a job once — you want to run the *same* job multiple times with slightly different inputs, like testing against several versions of a language runtime to make sure your code isn't accidentally relying on version-specific behavior. Writing that job three separate times would be repetitive and hard to maintain; a **matrix** lets you define it once and have GitHub multiply it out automatically.

```yaml
jobs:
  test:
    strategy:
      fail-fast: false
      matrix:
        python-version: ["3.11", "3.12", "3.13"]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: ${{ matrix.python-version }}
      - run: |
          pip install -r requirements.txt
          pytest
```

One parallel job per matrix combination — so this one block of YAML actually spins up **three separate jobs**, one for Python 3.11, one for 3.12, one for 3.13, all running at the same time. `fail-fast: false` is worth calling out: by default, if one matrix combination fails, GitHub cancels the rest of the matrix immediately to save time. Setting it to `false` tells GitHub "let all of them finish regardless, I want to see the full picture of which versions pass and which don't."

---

## Secrets & variables

Not every value in your pipeline is safe to write directly into a YAML file — think database passwords, API keys, or SSH credentials. Those live in the repo settings instead, encrypted at rest, and are referenced by name rather than value.

| Type | UI location | Use for |
| ---- | ----------- | ------- |
| **Secrets** | Settings → Secrets and variables → Actions → Secrets | Tokens, passwords (masked) |
| **Variables** | Same → Variables | Non-sensitive config |

The distinction between the two is about sensitivity, not mechanics — they're used almost identically in YAML, but **secrets** get automatically masked in log output (GitHub replaces the value with `***` anywhere it appears in logs, even accidentally), while **variables** are shown in plain text since there's nothing to hide.

```yaml
steps:
  - run: ./deploy.sh
    env:
      HOST: ${{ secrets.EC2_HOST }}
      APP_ENV: ${{ vars.APP_ENV }}
```

- `secrets.GITHUB_TOKEN` is auto-issued per run (scoped by `permissions:`) — you never create this one yourself; GitHub generates a short-lived token automatically for every workflow run so it can, for example, push a Docker image to GitHub's own container registry on your behalf.
- Repo secrets are **not** available to workflows from **fork PRs** by default. This is a security guard rail: if anyone could open a pull request against your public repo and have it automatically run with access to your real secrets, that would be a huge attack vector — so GitHub deliberately withholds secrets in that scenario.
- Prefer `env:` injection over printing secrets in logs. Even with masking, it's good practice to never explicitly `echo` a secret's value, since edge cases can occasionally leak partial values into logs.

---

## Caching vs artifacts

These two get confused a lot because both involve "saving files between runs," but they solve different problems.

| | **Cache** | **Artifact** |
| --- | --- | --- |
| Purpose | Speed up later runs | Keep / share outputs |
| Examples | pip/npm caches | reports, binaries |
| Scope | Keyed across runs | Per workflow run |

A **cache** exists purely for speed — it saves something like your `node_modules` or pip download cache so the next run doesn't have to re-download the exact same dependencies from the internet again. It's invisible to you as a user; you'd never manually download a cache. An **artifact**, by contrast, is something you actively want to look at or use afterward — a test report you want to open, a compiled binary you want to download, screenshots from a failed UI test.

```yaml
- uses: actions/cache@v4
  with:
    path: ~/.cache/pip
    key: ${{ runner.os }}-pip-${{ hashFiles('**/requirements.txt') }}
    restore-keys: |
      ${{ runner.os }}-pip-

- uses: actions/upload-artifact@v4
  with:
    name: test-results
    path: test-results.xml
```

The `key` on the cache step is worth understanding: it's built from a hash of `requirements.txt`. That means if your dependencies file doesn't change, the cache key stays the same and GitHub reuses the old cache. The moment you add or update a dependency, the file's hash changes, the key changes, and GitHub knows the old cache is now stale and builds a fresh one — this keeps the cache both fast *and* correct.

Cache ≠ artifact: one is an optimization; the other is a retained output.

---

## Concurrency

Cancel outdated runs on the same ref:

```yaml
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
```

Imagine pushing three commits to a branch in quick succession (common when you're iterating fast on a PR). Without `concurrency`, GitHub would dutifully queue up and run all three full pipelines back to back, even though only the last one's result actually matters to you. This block tells GitHub "group runs by branch, and if a newer run starts on the same branch, cancel whatever's still in progress." It's a small block but it saves real time and Actions minutes on active branches.

Useful on busy PR branches where every push would otherwise queue a full pipeline.

---

## Service containers

Some tests need a real dependency running alongside them — most commonly a database. Rather than mocking it out entirely, GitHub Actions can spin up an actual Docker container (like Postgres) right next to your job, live for the duration of that job only, and then throw it away.

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
        ports:
          - 5432:5432
        options: >-
          --health-cmd "pg_isready"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - run: pytest
        env:
          DATABASE_URL: postgres://postgres:postgres@localhost:5432/postgres
```

Steps reach the service on `localhost:<port>` — from the perspective of your test code, it looks exactly like a normal local Postgres instance, because for the duration of the job, it effectively is one. The `options` block with health checks matters because containers take a moment to actually be ready to accept connections after starting; the health check makes GitHub wait until Postgres confirms it's actually up before letting your test steps run, avoiding flaky "connection refused" failures on the very first test run. See [[05_Databases/00_Database_MOC|Databases]] and [[01_Containers/Docker/00_Docker_MOC|Docker]].

---

## Reusable workflows & composite actions

As a project (or an organization with many repos) grows, you'll notice the same handful of steps — checkout, install dependencies, run linter — copy-pasted across many workflow files. These two mechanisms exist to stop that duplication.

| Pattern | Reuses | When |
| ------- | ------ | ---- |
| **Composite action** | Steps | Shared setup/lint snippets |
| **Reusable workflow** | Whole workflow/jobs | Shared CI across repos |

A **composite action** packages a handful of steps into something you can call with a single `uses:` line, similar to writing your own mini-library of Actions. A **reusable workflow** goes further and lets an entire workflow (with its own jobs) be called from another repo's workflow file — this is the pattern larger engineering orgs use to enforce "every repo runs the same standard CI" without copying YAML everywhere.

```yaml
jobs:
  call-shared-tests:
    uses: ./.github/workflows/shared-test.yml
    secrets: inherit
```

`secrets: inherit` passes all of the calling workflow's secrets through to the reusable one, so it doesn't need to be told about each secret individually.

---

## Security

**Pin actions** — prefer `@vN`; for high-risk pipelines, pin to a full commit SHA (tags can move). This deserves a moment of context: when you write `uses: actions/checkout@v4`, you're trusting that whoever controls that action's repository won't publish something malicious under that tag later. Tags *can* technically be moved to point at different code after the fact. Pinning to a full commit SHA (a long hash instead of `v4`) guarantees you're always running the exact code you reviewed, at the cost of needing to manually bump it when you want updates.

**Least privilege**

```yaml
permissions:
  contents: read
  packages: write
```

By default, the auto-generated `GITHUB_TOKEN` can have fairly broad permissions on your repo. Explicitly declaring `permissions:` narrows that down to only what this specific workflow actually needs — here, read access to the code and write access to publish packages, nothing more. If a step or a compromised third-party action tried to do something outside that scope, it would simply be denied.

**Environments** — gate production with required reviewers:

```yaml
deploy:
  needs: build
  runs-on: ubuntu-latest
  environment: production
  steps:
    - run: ./deploy.sh
```

An `environment` in GitHub Actions is a named target (like `production` or `staging`) that you configure in repo settings, and you can attach rules to it — most usefully, "require a specific person to click approve before this job is allowed to actually run." This turns a fully automated deploy into a semi-automated one with a human checkpoint, without giving up any of the automation of build/test.

**OIDC (cloud)** — prefer short-lived federated credentials over long-lived access keys: workflow requests an ID token (`permissions: id-token: write`), cloud provider trusts the repo/branch, temporary creds are issued. The problem this solves: storing a permanent AWS access key as a GitHub secret means that key is valid forever until someone manually rotates it — if it ever leaks, it's a standing risk. OIDC instead has GitHub issue a short-lived, cryptographically signed token proving "this really is a run from this exact repo," and the cloud provider trades that for temporary credentials that expire shortly after. Nothing long-lived is ever stored as a secret at all. Wire the exact IAM role when connecting to [[02_Cloud_Providers/AWS/00_Overview|AWS]] (or equivalent).

---

## CI vs CD

| Stage | Behavior | Human gate? |
| ----- | -------- | ----------- |
| **CI** | Install, lint, test (and often build) on push/PR | Usually no |
| **CD — Delivery** | Produce a release-ready artifact | Yes — deploy is manual |
| **CD — Deployment** | Artifact ships to an environment automatically | No |

The distinction between Delivery and Deployment is smaller than people expect, and it's really just about where the human checkpoint sits. In both cases the pipeline gets your code all the way to "ready to ship." **Delivery** stops one step short and waits for a person to click a button. **Deployment** removes that click entirely — the moment the pipeline is happy, the code is live. Neither is objectively "better"; Deployment is faster and more consistent, Delivery gives you a manual safety valve for higher-risk releases.

Auto-deploy from `main` with zero approval is Continuous **Deployment**. Pair it with Environments + solid CI if you use it — the `environment:` block from the Security section above is exactly the tool that lets you dial this back toward Delivery if you decide you want the manual gate after all.

---

## End-to-end pipeline shape

Common backend pattern: **test → build/push image → deploy (main only)**.

```yaml
name: App CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:

concurrency:
  group: app-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read
  packages: write

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: npm
      - run: npm ci
      - run: npm test

  build-and-push:
    needs: test
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    outputs:
      image: ${{ steps.meta.outputs.image }}
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - id: meta
        run: echo "image=ghcr.io/${{ github.repository }}:${{ github.sha }}" >> "$GITHUB_OUTPUT"
      - uses: docker/build-push-action@v6
        with:
          push: true
          tags: ${{ steps.meta.outputs.image }}

  deploy:
    needs: build-and-push
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: echo "Deploy ${{ needs.build-and-push.outputs.image }}"
      # Replace with SSH, kubectl, or cloud deploy action
```

This example ties together almost everything above in one realistic pipeline: `concurrency` avoids piling up redundant runs, `permissions` stays minimal, `test` runs for every PR and push, `build-and-push` is gated with `if:` so it only fires on real merges to `main` (not every PR), and `deploy` sits behind an `environment` so a human can review before it actually goes live.

| Event | What runs |
| ----- | --------- |
| PR | `test` only (`if` skips build/deploy) |
| Push to `main` | test → image push → deploy (Environment may require approval) |

Deploy target is orthogonal: [[02_Cloud_Providers/AWS/Computing/EC2|EC2]], [[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]], etc. — the `deploy` job's final step is intentionally left generic (`echo`), because the actual deployment mechanism depends entirely on where your app lives; the rest of the pipeline above it stays the same regardless.

---

## Debugging

| Approach | Detail |
| -------- | ------ |
| Step logs | Actions → run → job → failing step |
| Re-run failed jobs | Replays only failed jobs |
| `ACTIONS_STEP_DEBUG=true` | Verbose runner logs (repo variable) |

When something fails, the Actions tab on GitHub shows you exactly which step in which job failed, along with its full console output — this is usually enough to diagnose the problem without needing to reproduce it locally. "Re-run failed jobs" is a small time-saver: instead of re-running the entire pipeline (including jobs that already passed), it only replays the ones that failed, which is faster when you're iterating on a fix.

Common failures: wrong paths, mistyped secret names, lockfile drift (`npm ci`), missing service containers.

That last one deserves a note for beginners: `npm ci` (as opposed to `npm install`) deliberately fails if your `package-lock.json` doesn't exactly match `package.json` — this is intentional strictness for CI, since it guarantees the exact same dependency versions every single run, but it means a lockfile you forgot to commit will show up as a CI failure even though `npm install` would've worked fine locally.

---

## Practical defaults

- Checkout in every job that needs the repo
- Gate deploy with `if:` and/or `environment:`
- Pin actions; set minimal `permissions:`
- Use concurrency on active branches
- Secrets for secrets; variables for config
- Mark critical workflows as required status checks on the PR

---

## Related notes

- [[00_CI_CD_Fundamentals]] — CI vs CD, pipelines, gates, environments (theory)
- [[Git]] — version control prerequisites (commits, branches, push/pull)
- [[Linux_Commands]] — shell inside `run:`
- [[01_Containers/Docker/00_Docker_MOC|Docker]] — images pipelines often build
- [[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]] — common deploy target
- [[02_Cloud_Providers/AWS/00_Overview|AWS Overview]] — cloud deploy + IAM/OIDC
- [[04_DevOps_Cloud/00_MOC|DevOps & Cloud Master Roadmap]]

---

## References

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Workflow syntax](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions)
- [Security hardening](https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions)