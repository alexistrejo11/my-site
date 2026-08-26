# Cost-Based Optimizer

> Planner that picks the lowest-estimated-cost plan using table statistics.

## What it is

- Estimates row counts, I/O, CPU per operator.
- Bad stats → bad plans (stale ANALYZE hurts).
- Contrast with rule-based optimizers (legacy).

## Why it matters

Understanding **Cost-Based Optimizer** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Indexing]]
- [[Secondary_Indexes]]
- [[Composite_Index]]
- [[Covering_Index]]
- [[00_MOC]] — Indexing & Query Optimization
- [[00_Software_Engineer_MOC]] — full glossary roadmap
