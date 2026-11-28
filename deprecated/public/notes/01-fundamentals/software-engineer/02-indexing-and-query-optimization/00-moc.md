# 02. Indexing & Query Optimization

> How indexes and planners make queries fast — B-trees, LSM, and bloom filters.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[Indexing]] | Auxiliary data structures that let the engine find rows without full table scans. |
| [[Secondary_Indexes]] | Indexes on non-primary-key columns for alternate lookup paths. |
| [[Composite_Index]] | Single index spanning multiple columns in defined order. |
| [[Covering_Index]] | Index that contains all columns needed by a query — no heap fetch. |
| [[Bloom_Filter]] | Probabilistic structure: quickly tells you a key is **definitely not** present. |
| [[Query_Planner]] | Engine component that chooses execution strategy for a SQL query. |
| [[Cost_Based_Optimizer]] | Planner that picks the lowest-estimated-cost plan using table statistics. |
| [[B_Tree]] | Balanced tree index — default for most relational databases. |
| [[LSM_Tree]] | Log-Structured Merge tree — write-optimized storage used in Cassandra, RocksDB, LevelDB. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
