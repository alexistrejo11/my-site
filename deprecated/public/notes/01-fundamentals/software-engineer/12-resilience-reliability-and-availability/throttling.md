# Throttling

> Gradually slow request rate to protect system capacity.

## What it is

- Queue + delay vs hard reject.
- Client-side adaptive throttling in gRPC.
- Different from [[Rate Limiting]] (often hard cap).

## Why it matters

Understanding **Throttling** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Failover]]
- [[High_Availability]]
- [[Circuit_Breaker]]
- [[Rate_Limiting]]
- [[00_MOC]] — Resilience, Reliability & Availability
- [[00_Software_Engineer_MOC]] — full glossary roadmap
