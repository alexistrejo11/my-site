# 06. Consistency Models

> Guarantees readers see — ACID, eventual vs strong, snapshots, and MVCC.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[ACID]] | Atomicity, Consistency, Isolation, Durability — transactional guarantees in RDBMS. |
| [[Eventual_Consistency]] | Replicas converge over time if no new writes — no immediate global truth. |
| [[Strong_Consistency]] | After a write completes, all readers see the new value. |
| [[Snapshot_Isolation]] | Each transaction reads from a consistent snapshot as of transaction start. |
| [[MVCC]] | Multi-Version Concurrency Control — keep old row versions for concurrent readers. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
