# FastAPI Master Note ⚡

> **FastAPI** is a modern, high-performance Python framework for building APIs. It excels at HTTP routing, lightning-fast data parsing/validation via **Pydantic**, and native concurrency with **async/await**.

## What is FastAPI?

FastAPI is a **minimalist microframework** — a precision-engineered piece of tooling. Unlike Django's batteries-included monolith (built-in ORM, auth, admin panel), FastAPI does three things exceptionally well and leaves the rest to you:

1. **Route HTTP requests**
2. **Parse and validate data** at C-speed via Pydantic
3. **Handle concurrency** natively with async/await

Because FastAPI has **no built-in ORM**, you externalize persistence (SQLAlchemy, SQLModel, Tortoise, etc.). That gives you brutal flexibility — but **you** are the system architect.

```mermaid
flowchart LR
    Client --> Starlette[Starlette / ASGI]
    Starlette --> FastAPI[FastAPI Router]
    FastAPI --> Pydantic[Pydantic Validation]
    FastAPI --> Depends[Dependency Injection]
    Depends --> DB[(SQLAlchemy / SQLModel)]
    FastAPI --> Response[JSON Response]
```

## FastAPI vs Django — When to Choose What

| Feature | Django | FastAPI |
|---------|--------|---------|
| **Philosophy** | Batteries-included monolith | Modular microframework (pick your pieces) |
| **ORM** | Built-in, sync by default (very mature) | External (SQLAlchemy/SQLModel, async-native) |
| **Validation** | Django Forms / DRF Serializers | Pydantic (data-layer validation, near C speed) |
| **Speed** | Standard | Top-tier (Starlette + Uvicorn) |
| **Learning curve** | Steeper ("The Django Way") | Gentler (plain Python + type hints) |
| **Best for** | Full web apps, admin, CMS, CRUD monoliths | APIs, microservices, real-time, ML inference endpoints |

## 🎓 Learning Paths

### 🟢 Track 1: "I'm new to FastAPI"
**Time: 1-2 days**

1. [[01_ASGI_vs_WSGI]] - Understand the async runtime
2. [[02_Declaring_Endpoints]] - Path, query, and body parameters
3. [[01_Pydantic_V2_Foundations]] - BaseModels and type hints
4. [[03_The_Dependency_Injection]] - The `Depends` system

**Build**: A CRUD API for a todo list (in-memory first)

---

### 🟡 Track 2: "I need a production API with a database"
**Time: 2-3 days**

**Prerequisites**: Track 1

1. [[02_Data_Shaping_Schemas]] - Input vs output schemas
2. [[01_Decoupling_The_ORM]] - SQLAlchemy / SQLModel setup
3. [[02_Async_Database_Sessions]] - Session lifecycle with `Depends`
4. [[03_Migrations_with_Alembic]] - Schema versioning

**Build**: User registration API with PostgreSQL

---

### 🔴 Track 3: "I'm shipping to production"
**Time: 1-2 days**

**Prerequisites**: Track 1 + 2

1. [[01_Async_Await_Deep_Dive]] - `async def` vs `def` (critical)
2. [[03_Custom_Validators]] - Advanced Pydantic
3. [[02_Background_Tasks]] - Native tasks vs Celery
4. [[03_Global_Error_Handling]] - Clean error responses

**Build**: Harden an existing API (errors, logging, async discipline)

---

## 📚 Content Index

### Core & Routing
- [[01_ASGI_vs_WSGI]] - Uvicorn, Starlette, and the event loop
- [[02_Declaring_Endpoints]] - Path, query, and body parameters
- [[03_The_Dependency_Injection]] - The `Depends` system

### Data Validation (Pydantic)
- [[01_Pydantic_V2_Foundations]] - BaseModels, type hints, strict typing
- [[02_Data_Shaping_Schemas]] - Input vs output schemas (don't leak passwords)
- [[03_Custom_Validators]] - `@field_validator` and transformations

### Database & External ORMs
- [[01_Decoupling_The_ORM]] - SQLAlchemy / SQLModel without coupling
- [[02_Async_Database_Sessions]] - Session lifecycle with `Depends`
- [[03_Migrations_with_Alembic]] - Django's `makemigrations` equivalent

### Concurrency & Advanced
- [[01_Async_Await_Deep_Dive]] - When to use `async def` vs `def`
- [[02_Background_Tasks]] - Native background tasks vs Celery
- [[03_Global_Error_Handling]] - Custom exception handlers

## 🛠️ Quick Reference

```bash
pip install "fastapi[standard]"
uvicorn main:app --reload
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

```python
from fastapi import FastAPI

app = FastAPI(title="My API", version="1.0.0")

@app.get("/health")
async def health():
    return {"status": "ok"}
```

Interactive docs: `http://localhost:8000/docs` (Swagger) · `/redoc` (ReDoc)

## 🔗 External Resources

- [FastAPI Official Docs](https://fastapi.tiangolo.com/)
- [Pydantic V2 Docs](https://docs.pydantic.dev/)
- [SQLModel](https://sqlmodel.tiangolo.com/)
- [Starlette](https://www.starlette.io/)

## 📝 Notes

- 🟢 beginner · 🟡 intermediate · 🔴 advanced
- Combat tips and anti-patterns included — not a clone of official docs
- Focus on **why** you architect things this way

---

*Last updated: {{date}}*
