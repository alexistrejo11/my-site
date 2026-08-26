# CAP Theorem

> Under partition, a system must choose between consistency and availability.

## What it is

- **C**onsistency, **A**vailability, **P**artition tolerance — pick two under network split.
- In practice: CP (strong consistency) vs AP (eventual) tuning.
- See [[Eventual Consistency]] and [[Strong Consistency]].

## Why it matters

Understanding **CAP Theorem** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Consensus]]
- [[Quorum]]
- [[BASE]]
- [[Split_Brain]]
- [[00_MOC]] — Distributed Systems Fundamentals
- [[00_Software_Engineer_MOC]] — full glossary roadmap
