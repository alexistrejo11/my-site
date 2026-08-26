# 04. Replication & Data Distribution

> Copies of data across nodes — leader/follower, geo-replication, and federation.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[Read_Replicas]] | Secondary copies that serve read traffic while leader handles writes. |
| [[Leader_Follower_Replication]] | Single leader accepts writes; followers replicate the log. |
| [[Multi_Leader_Replication]] | Multiple nodes accept writes — conflicts possible. |
| [[Logical_Replication]] | Replicate row/change events (INSERT/UPDATE/DELETE) at logical level. |
| [[Physical_Replication]] | Copy WAL/storage pages block-by-block to standby. |
| [[Geo_Replication]] | Replicating data across geographic regions for latency and DR. |
| [[Federation]] | Splitting databases by domain or tenant across independent systems. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
