# Software Engineer: Data & Systems Concepts

> Master glossary of **73 concepts** across data modeling, distributed systems, storage, and operations — organized for deep study and web publishing.

← [[01_Fundamentals/Computer_Architecture/00_MOC|Computing Master Index]]

---

## Sections

| Section | Focus |
| ------- | ----- |
| [[01_Data_Modeling_and_Schema_Design/00_MOC|01. Data Modeling & Schema Design]] | How to structure data — normalization, evolution, and precomputed views. |
| [[02_Indexing_and_Query_Optimization/00_MOC|02. Indexing & Query Optimization]] | How indexes and planners make queries fast — B-trees, LSM, and bloom filters. |
| [[03_Partitioning_Sharding_and_Data_Distribution/00_MOC|03. Partitioning, Sharding & Data Distribution]] | Splitting data across nodes — hash/range keys, hot spots, and rebalancing. |
| [[04_Replication_and_Data_Distribution/00_MOC|04. Replication & Data Distribution]] | Copies of data across nodes — leader/follower, geo-replication, and federation. |
| [[05_Distributed_Systems_Fundamentals/00_MOC|05. Distributed Systems Fundamentals]] | Core ideas for multiple nodes — consensus, quorums, CAP, and split-brain. |
| [[06_Consistency_Models/00_MOC|06. Consistency Models]] | Guarantees readers see — ACID, eventual vs strong, snapshots, and MVCC. |
| [[07_Distributed_Transactions/00_MOC|07. Distributed Transactions]] | Coordinating commits across multiple nodes — 2PC and 3PC. |
| [[08_Concurrency_Control_and_Locking/00_MOC|08. Concurrency Control & Locking]] | How databases serialize concurrent access — deadlocks and lock strategies. |
| [[09_Transaction_Anomalies/00_MOC|09. Transaction Anomalies]] | Isolation failures — dirty reads, phantoms, and skew patterns. |
| [[10_Storage_Engine_Internals/00_MOC|10. Storage Engine Internals]] | How data hits disk — WAL, compaction, row vs columnar layouts. |
| [[11_Scalability_and_Performance/00_MOC|11. Scalability & Performance]] | Growing systems — horizontal vs vertical scale, pooling, cache, backpressure. |
| [[12_Resilience_Reliability_and_Availability/00_MOC|12. Resilience, Reliability & Availability]] | Staying up under failure — failover, HA, circuit breakers, and throttling. |
| [[13_Data_Integration_and_Change_Propagation/00_MOC|13. Data Integration & Change Propagation]] | Moving and syncing data — CDC, migration, idempotency, exactly-once. |
| [[14_Analytics_and_Data_Platforms/00_MOC|14. Analytics & Data Platforms]] | Large-scale analytics storage — data lakes vs warehouses. |

---

## How to use this

1. Pick a **section** aligned with what you're building (e.g. replication before multi-region).
2. Open the section **00_MOC** and read concepts in order or by need.
3. Each note has frontmatter ready for your static site (`slug`, `description`, `tags`).
4. Add new notes in the matching numbered folder and update that section's MOC.

---

## Cross-cutting themes

| Theme | Sections |
| ----- | -------- |
| **Correctness** | 06, 07, 08, 09 |
| **Scale-out** | 03, 04, 11 |
| **Performance** | 02, 10, 11 |
| **Operations** | 12, 13 |
| **Analytics** | 14 |

---

## Legacy index

Original flat list preserved at [[CONCEPT]] (redirects here).
