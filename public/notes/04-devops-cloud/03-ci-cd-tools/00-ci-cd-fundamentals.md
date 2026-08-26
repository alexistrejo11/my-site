# CI/CD Fundamentals

> Automate the path from commit to running software so integration is frequent, feedback is fast, and releases are boring.

**CI/CD** is a set of practices (backed by tooling) for integrating code changes often and shipping them safely. **CI** is about merging and verifying; **CD** is about getting verified changes to an environment — either ready for a human to promote (**Delivery**) or shipped automatically (**Deployment**). Tools like [[Github_Actions]] implement the pipeline; this note covers the ideas underneath.

---

## What problem it tends to solve

| Pain | CI/CD response |
| ---- | -------------- |
| Long-lived branches that never merge cleanly | Integrate small changes often (CI) |
| “It worked on my machine” | Same build/test steps on a clean agent every time |
| Releases that take days and scare the team | Repeatable package + promote path (CD) |
| Bugs found only in production | Shift checks left — test on every change |
| Manual, undocumented deploy steps | Pipeline as the contract for how software ships |

CI/CD does **not** invent product quality by itself. Bad tests, unclear ownership, or a broken architecture still fail — they just fail **earlier and more visibly**.

---

## CI vs CD (precise meanings)

| Term | Focus | Typical activities |
| ---- | ----- | ------------------ |
| **Continuous Integration (CI)** | Keep the mainline healthy | Build, unit/integration tests, lint, static analysis on every change |
| **Continuous Delivery** | Always have a **release-ready** artifact | Package (image, binary), deploy to staging, wait for approval to prod |
| **Continuous Deployment** | Every green change **can go to prod** | Same as delivery, but production promote is automatic |

```text
  commit / PR
       │
       ▼
┌─────────────┐
│     CI      │  verify the change
└──────┬──────┘
       │ artifact (image, package, bundle)
       ▼
┌─────────────┐
│     CD      │  deliver or deploy
└─────────────┘
```

Delivery and Deployment are both “CD.” The difference is the **human gate** before production. See also the short recap in [[Github_Actions]].

---

## The pipeline as a concept

A **pipeline** is an ordered set of stages that a change passes through. Stages are logical, not tied to one vendor:

| Stage | Intent |
| ----- | ------ |
| **Source** | Change enters from VCS ([[Git]]) — push, PR, tag |
| **Build** | Compile / bundle / produce an artifact |
| **Test** | Automated checks (unit → integration → maybe e2e) |
| **Package** | Immutable artifact (often a [[01_Containers/Docker/00_Docker_MOC|Docker]] image) |
| **Deploy** | Run that artifact in an environment |
| **Verify** | Smoke tests, health checks, metrics after deploy |

Not every repo needs every stage on day one. A healthy minimum is: **CI on every PR** + **a defined way to get an artifact into an environment**.

---

## Feedback loops and batch size

CI assumes **small, frequent** integrations beat large, rare merges:

- Smaller diffs → easier review, clearer blame, faster rollback
- Faster feedback → developers fix breaks while context is fresh
- Mainline stays releasable (or close to it)

Long-lived feature branches fight CI: merge conflicts grow, and “integration” becomes a project of its own. Trunk-based development and short-lived PRs are cultural complements to the tooling — not required on day one, but they explain why CI shops obsess over merge frequency.

---

## Quality gates

A **gate** is a condition that must pass before the change proceeds:

| Gate | Example |
| ---- | ------- |
| Automated | Tests green, lint clean, security scan under threshold |
| Policy | Required reviewers, signed commits, “no deploy on Friday” |
| Environment | Staging soak time, manual approval for production |

Gates encode **risk tolerance**. A library might gate only on unit tests; a payments service might require staging + approval + canary. The pipeline makes those rules explicit instead of tribal knowledge.

---

## Environments

Environments separate **where** software runs and **how dangerous** a mistake is:

| Environment | Role |
| ----------- | ---- |
| **Dev / ephemeral** | Fast iteration, often per-PR previews |
| **Staging / QA** | Production-like validation |
| **Production** | Real users |

CD promotes the **same artifact** across environments when possible (build once, deploy many). Rebuilding “the same commit” differently for prod invites drift. Artifacts + config (env vars, secrets) separate **what you built** from **where it runs**.

---

## Artifacts and immutability

An **artifact** is the output of a successful build: jar, wheel, container image, static site bundle. Good practice:

- Trace artifact → commit SHA (and ideally build id)
- Prefer immutable tags/digests over floating `latest` for releases
- Store in a registry or package repo, not only on a laptop

This is why CD and container registries show up together — the pipeline’s job after CI is often “publish something you can roll forward or back.”

---

## Deployment strategies (theory)

How you put a new version live affects downtime and blast radius:

| Strategy | Idea |
| -------- | ---- |
| **Recreate** | Stop old, start new — simple, brief downtime |
| **Rolling** | Replace instances gradually |
| **Blue/green** | Two full stacks; switch traffic when ready |
| **Canary** | Small % of traffic on the new version first |

Orchestrators ([[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]]) and load balancers implement these; CI/CD **triggers** and **observes** them. Choosing a strategy is a reliability decision, not a YAML trivia question.

---

## Where CI/CD sits in the stack

```text
Developer  →  Git (source of truth)
                │
                ▼
           CI pipeline   →  tests + build
                │
                ▼
           Artifact store (registry / packages)
                │
                ▼
           CD     →  Dev / Staging / Prod
                │
                ▼
           Runtime (VMs, containers, Kubernetes, PaaS)
                │
                ▼
           Observability (did the release actually work?)
```

Upstream: [[Git]]. Packaging: [[01_Containers/Docker/00_Docker_MOC|Docker]]. Runtime: cloud / [[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]]. After deploy: [[04_Observability/00_Overview|Observability]].

---

## Anti-patterns (theory)

| Anti-pattern | Why it hurts |
| ------------ | ------------ |
| CI that is optional or often red | Team learns to ignore the signal |
| Building different artifacts per environment | “Works in staging” ≠ “what we shipped” |
| Manual prod steps not in the pipeline | Undocumented knowledge; unreproducible releases |
| No rollback story | Forward-only pipelines amplify incident duration |
| Testing only after merge to main | Feedback arrives too late |

---

## Tooling vs practice

| Layer | Examples |
| ----- | -------- |
| **Practice** | Small PRs, green main, automated tests, promote artifacts |
| **Engine** | [[Github_Actions]], GitLab CI, Jenkins, CircleCI, cloud build systems |
| **Targets** | SSH host, ECS/EKS, Cloud Run, static hosting |

Learn the **practice** once; map it onto whichever engine the team uses. This vault’s deep tool note is [[Github_Actions]].

---

## Related notes

- [[Github_Actions]] — implement pipelines on GitHub
- [[Git]] — source of truth (commits, branches) that CI listens to
- [[01_Containers/Docker/00_Docker_MOC|Docker]] — common package format for CD
- [[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]] — common deploy target / rolling strategies
- [[04_Observability/00_Overview|Observability]] — validate releases after deploy
- [[04_DevOps_Cloud/00_MOC|DevOps & Cloud Master Roadmap]]
