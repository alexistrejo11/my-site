# Container Lifecycle States

> Containers move through a small state machine. Knowing the names helps when `docker ps -a` shows something unexpected.

---

## States (typical)

| State | Meaning |
| ----- | ------- |
| **created** | Exists but not started |
| **running** | Main process executing |
| **paused** | cgroup frozen (`docker pause`) |
| **restarting** | Restart policy in action |
| **exited** | Main process ended (code preserved) |
| **dead** | Rare; daemon cleanup edge case |

`docker ps` shows running; `docker ps -a` includes exited.

---

## Transitions

```text
create → start → running → stop → exited
                    ↓
                  pause ↔ unpause
```

- **Exit code** matters for `on-failure` restart policy — [[04_Containers_and_Lifecycle/03_Restart_Policies]]
- **Removing** a running container needs `-f` or stop first

---

## PID 1 notes

The container lives as long as **PID 1** (ENTRYPOINT/CMD). If it exits, container goes **exited** — even if child processes remain (zombie/orphan behavior depends on init).

---

## Related notes

- [[04_Containers_and_Lifecycle/03_Restart_Policies]]
- [[05_CLI_Commands/02_Container_Commands_run_ps_stop_rm]]
- [[02_Images/01_Images_vs_Containers]]
- [[00_Docker_MOC]]
