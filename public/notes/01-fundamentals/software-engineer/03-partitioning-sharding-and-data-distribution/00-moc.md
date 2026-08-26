# 03. Partitioning, Sharding & Data Distribution

> Splitting data across nodes — hash/range keys, hot spots, and rebalancing.

← [[00_Software_Engineer_MOC]]

---

## Concepts

| Note | Summary |
| ---- | ------- |
| [[Clustering]] | Physically ordering or grouping related rows on disk or nodes. |
| [[Hash_Partitioning]] | Assign rows to partitions via hash(partition_key) mod N. |
| [[Range_Partitioning]] | Split data by contiguous key ranges (dates, IDs). |
| [[Time_Series_Partitioning]] | Range partitioning by time — common for metrics and logs. |
| [[Consistent_Hashing]] | Hash ring mapping keys to nodes with minimal remapping when nodes change. |
| [[Rebalancing]] | Moving partitions or hash ranges between nodes to equalize load. |
| [[Resharding]] | Changing the number of shards or partition scheme. |
| [[Data_Locality]] | Keeping compute close to the data it processes to cut network cost. |
| [[Hot_Partition]] | One shard receiving disproportionate traffic — bottleneck for the whole system. |
| [[Data_Skew]] | Uneven data or query distribution across partitions or workers. |

---

## Suggested order

Read top-to-bottom within this section, or jump to the concept you need and follow **Related notes** links.

## Add a new concept

Create a note in this folder using [[00_System/Templates/Template_Tech_Note]], add a row to this table, and link it from [[00_Software_Engineer_MOC]].
