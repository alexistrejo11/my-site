# 08. Concurrency Control & Locking

> How databases serialize concurrent access — deadlocks and lock strategies.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[Deadlock]] | Circular wait — each transaction holds a lock the other needs. |
| [[Lock_Escalation]] | Engine upgrades many row locks to table lock to save memory. |
| [[Optimistic_Locking]] | Assume no conflict; check version at commit time. |
| [[Pessimistic_Locking]] | Acquire locks before modifying — SELECT FOR UPDATE. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
