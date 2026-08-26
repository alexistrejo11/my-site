# Inspecting Commands: logs, exec, inspect, top

> When something misbehaves, these four usually tell you what the container thought it was doing.

---

## logs

```bash
docker logs -f --tail 100 web
docker logs --since 10m web
```

Stdout/stderr from PID 1 and children (driver-dependent).

---

## exec

```bash
docker exec -it web /bin/sh
docker exec web cat /etc/nginx/nginx.conf
```

Opens process **inside** running container — not the same as SSH.

---

## inspect

```bash
docker inspect web
docker inspect --format='{{.State.Status}}' web
docker inspect --format='{{json .NetworkSettings.Networks}}' web
```

Raw JSON for networks, mounts, env, labels.

---

## top

```bash
docker top web
```

Host-view of container processes (PIDs on host).

---

## Related notes

- [[05_CLI_Commands/02_Container_Commands_run_ps_stop_rm]]
- [[04_Containers_and_Lifecycle/01_Container_Lifecycle_States]]
- [[00_Docker_MOC]]
