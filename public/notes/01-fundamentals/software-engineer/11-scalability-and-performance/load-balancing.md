# Load Balancing

> Distribute requests across healthy backends.

## What it is

- Algorithms: round-robin, least connections, consistent hash.
- L4 (TCP) vs L7 (HTTP path/host) balancers.
- Health checks eject failed instances.

## Why it matters

Understanding **Load Balancing** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Horizontal_Scaling]]
- [[Vertical_Scaling]]
- [[Connection_Pooling]]
- [[Caching]]
- [[00_MOC]] — Scalability & Performance
- [[00_Software_Engineer_MOC]] — full glossary roadmap
