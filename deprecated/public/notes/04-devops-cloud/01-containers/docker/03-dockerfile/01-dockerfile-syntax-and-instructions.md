# Dockerfile Syntax and Instructions

> A Dockerfile is a linear script of image layers. Each line is a instruction; together they define filesystem + default metadata.

---

## Common instructions

| Instruction | Purpose |
| ----------- | ------- |
| `FROM` | Base image (required first real stage) |
| `WORKDIR` | Set working directory (creates path if needed) |
| `COPY` / `ADD` | Add files from build context |
| `RUN` | Execute command at **build** time (new layer) |
| `ENV` | Default environment variables |
| `ARG` | Build-time variables — [[03_Dockerfile/03_ENV_ARG_and_Build_Args]] |
| `EXPOSE` | Documentation for ports (does not publish) |
| `USER` | Run as non-root — [[10_Security/01_Running_as_Non_Root]] |
| `ENTRYPOINT` / `CMD` | Default process — [[03_Dockerfile/02_ENTRYPOINT_vs_CMD]] |

---

## Syntax notes

- `#` starts a comment
- Instructions are case-insensitive but UPPERCASE is convention
- Line continuation with `\` at end of line
- Exec form `["bin", "arg"]` vs shell form `bin arg` (signal handling differs)

---

## Minimal example

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["gunicorn", "-b", "0.0.0.0:8000", "app:application"]
```

---

## Related notes

- [[03_Dockerfile/04_COPY_vs_ADD]]
- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[02_Images/02_Image_Layers_and_Caching]]
- [[00_Docker_MOC]]
