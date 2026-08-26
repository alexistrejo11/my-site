# 09. Transaction Anomalies

> Isolation failures — dirty reads, phantoms, and skew patterns.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[Dirty_Read]] | Reading uncommitted data from another transaction. |
| [[Phantom_Read]] | Same query returns different rows because another txn inserted/deleted. |
| [[Read_Skew]] | Reading two related rows at different points in time — inconsistent snapshot. |
| [[Write_Skew]] | Two transactions read overlapping state and write disjoint rows — invariant breaks. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
