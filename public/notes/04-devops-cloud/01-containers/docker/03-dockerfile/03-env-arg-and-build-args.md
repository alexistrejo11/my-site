# ENV, ARG, and Build Args

> `ARG` dies with the build; `ENV` rides along into running containers. Mixing them up is a common source of "works in CI, wrong in prod."

---

## ARG (build-time)

- Only available during `docker build`
- Not persisted in final image unless echoed into `ENV` or files
- Override: `docker build --build-arg VERSION=1.2.3`
- `ARG` before `FROM` can parameterize base image (scoped to that stage)

```dockerfile
ARG NODE_VERSION=20
FROM node:${NODE_VERSION}-alpine
ARG APP_VERSION=dev
RUN echo $APP_VERSION > /version.txt
```

---

## ENV (runtime default)

- Baked into image config; visible in `docker inspect`
- Available to `RUN` lines **after** declaration during build too
- Override at run: `docker run -e KEY=val`

---

## Comparison

| | ARG | ENV |
| - | --- | --- |
| Scope | Build (mainly) | Build + container |
| Override at run | No | Yes (`-e`) |
| Good for | Version pins, feature flags at build | App config defaults |

Secrets should not go in either — use runtime injection ([[10_Security/03_Secrets_Management]]).

---

## Related notes

- [[08_Docker_Compose/03_Environment_Variables_and_env_files]]
- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[00_Docker_MOC]]
