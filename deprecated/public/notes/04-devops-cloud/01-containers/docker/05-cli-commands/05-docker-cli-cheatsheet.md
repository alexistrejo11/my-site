# Docker CLI Cheatsheet

> Grab-bag of commands I keep reaching for — not exhaustive.

---

## Images

```bash
docker build -t app:dev .
docker images
docker pull nginx:alpine
docker push registry.io/app:tag
docker rmi app:old
docker image prune -a
```

---

## Containers

```bash
docker run -d --name svc -p 3000:3000 app:dev
docker ps -a
docker stop svc && docker rm svc
docker logs -f svc
docker exec -it svc sh
docker inspect svc
```

---

## Compose

```bash
docker compose up -d
docker compose logs -f api
docker compose down -v
```

See [[08_Docker_Compose/04_Compose_CLI_Commands]].

---

## Cleanup & debug

```bash
docker system df
docker system prune -a --volumes   # destructive
docker stats
```

---

## Related notes

- [[00_Docker_MOC]]
- [[05_CLI_Commands/01_Image_Commands_build_pull_push_rmi]]
- [[05_CLI_Commands/02_Container_Commands_run_ps_stop_rm]]
