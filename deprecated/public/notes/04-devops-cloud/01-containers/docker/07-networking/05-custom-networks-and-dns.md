# Custom Networks and DNS

> Put related containers on the same user-defined network — they can reach each other by **container name** or **Compose service name**.

---

## Create & attach

```bash
docker network create appnet
docker run -d --name api --network appnet myapi
docker run -d --name web --network appnet myweb
# inside web: curl http://api:8080
```

Embedded DNS resolves names on that network (127.0.0.11 stub inside container).

---

## Aliases

```bash
docker run --network appnet --network-alias db-primary postgres
```

Compose sets service names automatically.

---

## Related notes

- [[08_Docker_Compose/02_Services_Networks_Volumes]]
- [[07_Networking/02_Bridge_Network]]
- [[01_Fundamentals/Networking/Protocols/DNS]]
- [[00_Docker_MOC]]
