# Idempotency

> Same operation applied multiple times has the same effect as once.

## What it is

- Idempotency keys on payment APIs.
- Consumers dedupe by event ID in Kafka.
- Essential for retries without duplicate side effects.

## Why it matters

Understanding **Idempotency** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Change_Data_Capture]]
- [[Data_Migration]]
- [[Exactly_Once_Semantics]]
- [[00_MOC]] — Data Integration & Change Propagation
- [[00_Software_Engineer_MOC]] — full glossary roadmap
