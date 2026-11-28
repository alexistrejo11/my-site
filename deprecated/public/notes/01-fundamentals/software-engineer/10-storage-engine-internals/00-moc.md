# 10. Storage Engine Internals

> How data hits disk — WAL, compaction, row vs columnar layouts.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[Write_Ahead_Logging]] | WAL — log changes before applying to data pages for crash recovery. |
| [[Checkpointing]] | Flushing dirty pages to disk so recovery replays less WAL. |
| [[Compaction]] | Merging SSTables or reclaiming space in LSM and append-only stores. |
| [[Row_Based_Storage]] | Store all columns of a row together — OLTP default. |
| [[Columnar_Storage]] | Store each column contiguously — analytics optimized. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
