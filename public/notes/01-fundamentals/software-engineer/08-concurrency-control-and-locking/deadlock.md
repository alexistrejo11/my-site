# Deadlock

> Circular wait — each transaction holds a lock the other needs.

## What it is

- DB detects cycle and aborts one victim (rollback + retry).
- Prevent: consistent lock ordering, shorter transactions.
- Application retries with backoff on deadlock error.

## Why it matters

Understanding **Deadlock** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Lock_Escalation]]
- [[Optimistic_Locking]]
- [[Pessimistic_Locking]]
- [[00_MOC]] — Concurrency Control & Locking
- [[00_Software_Engineer_MOC]] — full glossary roadmap
