# Schema Registry

> Central store for data schemas (often Avro/Protobuf/JSON Schema) in streaming pipelines.

## What it is

- Producers and consumers agree on compatible schema versions.
- Enables safe evolution rules (backward/forward compatibility).
- Common with Kafka — prevents silent deserialization failures.

## Why it matters

Understanding **Schema Registry** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Normalization]]
- [[Denormalization]]
- [[Schema_Evolution]]
- [[Materialized_Views]]
- [[00_MOC]] — Data Modeling & Schema Design
- [[00_Software_Engineer_MOC]] — full glossary roadmap
