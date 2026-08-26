# Failover

> Automatic or manual switch to standby when primary fails.

## What it is

- DNS, VIP, or leader election triggers routing change.
- RTO/RPO targets drive sync vs async replication.
- Test failover — [[Split-Brain]] is a real risk.

## Why it matters

Understanding **Failover** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[High_Availability]]
- [[Circuit_Breaker]]
- [[Throttling]]
- [[Rate_Limiting]]
- [[00_MOC]] — Resilience, Reliability & Availability
- [[00_Software_Engineer_MOC]] — full glossary roadmap
