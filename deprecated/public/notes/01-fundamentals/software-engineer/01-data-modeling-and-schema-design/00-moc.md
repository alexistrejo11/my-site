# 01. Data Modeling & Schema Design

> How to structure data — normalization, evolution, and precomputed views.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[Normalization]] | Organizing data into tables to reduce redundancy and update anomalies. |
| [[Denormalization]] | Intentionally duplicating data to speed reads at the cost of write complexity. |
| [[Schema_Evolution]] | Changing database schema over time without breaking running applications. |
| [[Schema_Registry]] | Central store for data schemas (often Avro/Protobuf/JSON Schema) in streaming pipelines. |
| [[Materialized_Views]] | Persisted query results refreshed on a schedule or on change. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
