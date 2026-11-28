# Write Skew

> Two transactions read overlapping state and write disjoint rows — invariant breaks.

## What it is

- Classic on-call scheduling: two people both think they're on call.
- Needs serializable isolation or explicit locking.
- Not always prevented by snapshot isolation alone.

## Why it matters

Understanding **Write Skew** helps you reason about trade-offs in production data systems — when to apply it, what breaks at scale, and how it connects to neighboring ideas in this section.

## In practice

- Map the concept to tools you use (PostgreSQL, Kafka, Redis, etc.).
- Look for metrics or symptoms that indicate misuse or missing optimization.
- Cross-read the section index: [[00_MOC]].

## Related notes

- [[Dirty_Read]]
- [[Phantom_Read]]
- [[Read_Skew]]
- [[00_MOC]] — Transaction Anomalies
- [[00_Software_Engineer_MOC]] — full glossary roadmap
