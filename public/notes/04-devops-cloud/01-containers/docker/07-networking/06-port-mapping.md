# Port Mapping

> `-p` connects host ports to container ports through NAT (bridge mode). `EXPOSE` in Dockerfile is mostly documentation.

---

## Syntax

```bash
docker run -p 8080:80 nginx          # host:container
docker run -p 127.0.0.1:8080:80 nginx  # bind localhost only
docker run -P nginx                   # publish all EXPOSE ports to random host ports
```

---

## EXPOSE vs publish

| | EXPOSE | `-p` |
| - | ------ | ---- |
| Opens host port | No | Yes |
| Documents intent | Yes | — |

Compose `ports:` section publishes ([[08_Docker_Compose/02_Services_Networks_Volumes]]).

---

## Common confusion

App must listen on `0.0.0.0` inside container, not only `127.0.0.1`, or host can't reach it.

---

## Related notes

- [[07_Networking/02_Bridge_Network]]
- [[05_CLI_Commands/02_Container_Commands_run_ps_stop_rm]]
- [[00_Docker_MOC]]
