# Compose Environment Variables and env Files

> Compose pulls config from the shell, `.env` files, and inline `environment` blocks — precedence can surprise you.

---

## Patterns

```yaml
services:
  api:
    env_file:
      - .env
      - .env.local
    environment:
      LOG_LEVEL: debug
      API_KEY: ${API_KEY}
```

Project directory `.env` also feeds **interpolation** in the compose file itself.

---

## Precedence (rough)

Shell exports → `--env-file` → service `env_file` → `environment` key (later wins within same tier — check docs for your compose version).

---

## Tips

- Don't commit `.env` with secrets — `.env.example` for keys only
- `${VAR:-default}` interpolation for optional values
- Aligns with [[03_Dockerfile/03_ENV_ARG_and_Build_Args]] for build args in `build.args`

---

## Related notes

- [[10_Security/03_Secrets_Management]]
- [[08_Docker_Compose/01_Compose_File_Structure]]
- [[00_Docker_MOC]]
