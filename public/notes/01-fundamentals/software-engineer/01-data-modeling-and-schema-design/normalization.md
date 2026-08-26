# Normalization

> Organizing data into tables to reduce redundancy and update anomalies.

## What it is

- Split entities so each fact is stored once (1NF → 3NF and beyond).
- Reduces **update/delete/insert anomalies** when the same data repeats.
- Join cost rises — balance with read patterns and [[Denormalization]].

## Why it matters

Understanding **Normalization** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Denormalization]]
- [[Schema_Evolution]]
- [[Schema_Registry]]
- [[Materialized_Views]]
- [[00_MOC]] — Data Modeling & Schema Design
- [[00_Software_Engineer_MOC]] — full glossary roadmap
