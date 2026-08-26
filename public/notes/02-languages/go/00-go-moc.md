# Go Master Roadmap

> **Go** optimizes for clarity, fast compilation, and first-class concurrency. This path moves from the language spec to CSP primitives, runtime internals, and backend APIs with Gin.
>
> Gin framework deep dives also live under `03_Backend/01_Frameworks/Gin_Go/` when you bridge language → production backend.

---

## Philosophy: Why Go?

| Principle | What it means in practice |
|-----------|---------------------------|
| **Simplicity** | Small language spec; one obvious way to do common tasks |
| **Composition over inheritance** | Struct embedding and interfaces—no class hierarchies |
| **Concurrency as a feature** | Goroutines + channels, not threads + locks by default |
| **Explicit errors** | `if err != nil`—failures are values, not exceptions |
| **Fast toolchain** | Single binary output; `go test`, `go fmt`, modules built-in |

---

## Learning Path

### 1. Language Specification

*Syntax, memory model, and Go's type system.*

| Note | Focus |
|------|--------|
| [[01_Pointers_and_Memory]] | Pointers, value vs reference semantics |
| [[02_Structs_and_Composition]] | Structs, embedding, struct tags |
| [[03_Slices_and_Arrays_Internals]] | Slice header: pointer, length, capacity |
| [[04_Implicit_Interfaces]] | Implicit interface satisfaction (duck typing) |

---

### 2. Concurrency Primitives

*CSP—Communicating Sequential Processes.*

| Note | Focus |
|------|--------|
| [[01_Goroutines_vs_Threads]] | OS threads vs green goroutines |
| [[02_Channels_and_Buffering]] | Buffered vs unbuffered channels |
| [[03_The_Select_Statement]] | Multiplexing, timeouts, non-blocking I/O |
| [[04_Sync_Package_and_Mutex]] | WaitGroup, Mutex, channels vs shared memory |

---

### 3. Runtime & Internals

*How the Go runtime actually works.*

| Note | Focus |
|------|--------|
| [[01_The_Go_Scheduler_GMP]] | G-M-P model and work stealing |
| [[02_Memory_Alloc_Escape_Analysis]] | Stack vs heap, escape analysis |
| [[03_Garbage_Collector_Tuning]] | Tri-color concurrent GC, latency tuning |

---

### 4. Ecosystem & Gin

*Tooling and high-performance HTTP APIs.*

| Note | Focus |
|------|--------|
| [[01_Error_Handling_Idiomatic]] | Errors as values, panic/recover |
| [[02_Go_Modules_and_Tooling]] | `go.mod`, `go.sum`, vendoring |
| [[03_Gin_Framework_Architecture]] | Gin-Gonic routing, middleware, handlers |

---

## Progress

| Track | Status |
|-------|--------|
| Language Specification | 📝 In progress |
| Concurrency Primitives | 📝 In progress |
| Runtime & Internals | 📝 In progress |
| Ecosystem & Gin | 📝 In progress |
