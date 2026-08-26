# Container Commands: run, ps, stop, rm

> `docker run` is where most flags live — name, ports, env, mounts, network, restart.

---

## run (common flags)

```bash
docker run -d --name web -p 8080:80 \
  -e NODE_ENV=production \
  -v app_data:/data \
  --restart unless-stopped \
  nginx:alpine
```

| Flag | Purpose |
| ---- | ------- |
| `-d` | Detached |
| `--name` | Stable name |
| `-p` | Port map — [[07_Networking/06_Port_Mapping]] |
| `-e` / `--env-file` | Environment |
| `-v` | Volume / bind mount |
| `--rm` | Auto-remove on exit |

---

## ps / stop / rm

```bash
docker ps
docker ps -a --filter "status=exited"
docker stop web          # SIGTERM, then SIGKILL
docker kill web          # SIGKILL immediately
docker rm web
docker container prune
```

---

## Related notes

- [[04_Containers_and_Lifecycle/01_Container_Lifecycle_States]]
- [[05_CLI_Commands/05_Docker_CLI_Cheatsheet]]
- [[00_Docker_MOC]]
