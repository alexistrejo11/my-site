# Rate Limiting

> Cap requests per client/IP/key in a time window.

## What it is

- Token bucket, leaky bucket, fixed/sliding window.
- Returns 429 Too Many Requests with Retry-After.
- Protects auth endpoints and expensive APIs.

## Why it matters

Understanding **Rate Limiting** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Failover]]
- [[High_Availability]]
- [[Circuit_Breaker]]
- [[Throttling]]
- [[00_MOC]] — Resilience, Reliability & Availability
- [[00_Software_Engineer_MOC]] — full glossary roadmap
