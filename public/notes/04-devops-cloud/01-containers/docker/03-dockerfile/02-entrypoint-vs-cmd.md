# ENTRYPOINT vs CMD

> Together they answer: **what binary runs** and **what default args it gets**. Override behavior at `docker run` depends on which you set.

---

## Roles

| Instruction | Typical role |
| ----------- | ------------ |
| `ENTRYPOINT` | Main executable (harder to replace entirely) |
| `CMD` | Default arguments **or** default command if no ENTRYPOINT |

---

## Combination matrix (exec form)

| Dockerfile | `docker run img` | `docker run img --help` |
| ---------- | ---------------- | ----------------------- |
| `CMD ["app"]` | runs `app` | replaces CMD → runs `--help` as command |
| `ENTRYPOINT ["app"]` | runs `app` | runs `app --help` (args appended) |
| Both | `app` + CMD args | ENTRYPOINT stays; CMD args replaced |

Shell form wraps with `/bin/sh -c` — signals may not reach your app (prefer exec form).

---

## Patterns

**Wrapper script as ENTRYPOINT** — migrations then exec:

```dockerfile
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["gunicorn", "app:application"]
```

**CLI tool image** — ENTRYPOINT fixed, CMD provides subcommand default.

---

## Related notes

- [[03_Dockerfile/01_Dockerfile_Syntax_and_Instructions]]
- [[05_CLI_Commands/02_Container_Commands_run_ps_stop_rm]]
- [[00_Docker_MOC]]
