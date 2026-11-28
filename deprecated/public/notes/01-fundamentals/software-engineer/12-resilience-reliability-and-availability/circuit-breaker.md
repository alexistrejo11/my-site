# Circuit Breaker

> Stop calling a failing dependency after threshold — fail fast.

## What it is

- States: closed → open → half-open probe.
- Prevents retry storms that amplify outages.
- Resilience4j, Hystrix patterns in microservices.

## Why it matters

Understanding **Circuit Breaker** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Failover]]
- [[High_Availability]]
- [[Throttling]]
- [[Rate_Limiting]]
- [[00_MOC]] — Resilience, Reliability & Availability
- [[00_Software_Engineer_MOC]] — full glossary roadmap
