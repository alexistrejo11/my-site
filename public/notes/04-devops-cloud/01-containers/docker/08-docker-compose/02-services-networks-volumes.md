# Compose Services, Networks, Volumes

> Compose creates a project network by default — service names become DNS hostnames.

---

## Example

```yaml
services:
  api:
    build: ./api
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://db:5432/app
    depends_on:
      - db
  db:
    image: postgres:16
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

`api` reaches `db` at hostname `db` on port 5432.

---

## Networks

```yaml
networks:
  frontend:
  backend:
services:
  web:
    networks: [frontend]
  api:
    networks: [frontend, backend]
```

---

## Related notes

- [[07_Networking/05_Custom_Networks_and_DNS]]
- [[06_Volumes_and_Storage/02_Named_Volumes]]
- [[08_Docker_Compose/01_Compose_File_Structure]]
- [[00_Docker_MOC]]
