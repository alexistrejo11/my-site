# Django Master Note 🎯

> **Django** is a high-level Python web framework that encourages rapid development and clean, pragmatic design.

## What is Django?

Django is a batteries-included framework that provides everything needed to build web applications: ORM, authentication, admin interface, security features, and more. It follows the **"Don't Repeat Yourself" (DRY)** principle and emphasizes reusability.

### Why Django?
- ✅ **Batteries included** - Built-in admin, authentication, ORM
- ✅ **Security by default** - CSRF, XSS, SQL injection protection
- ✅ **Scalable** - Used by Instagram, Pinterest, Disqus
- ✅ **Great documentation** - Comprehensive and well-maintained

## Architecture: Model-View-Template (MVT)

```mermaid
graph LR
    User[User Request] --> URL[URL Dispatcher]
    URL --> View[View]
    View --> Model[Model]
    Model --> DB[(Database)]
    View --> Template[Template]
    Template --> Response[HTTP Response]
```

## 🎓 Learning Paths (Choose Your Track)

### 🟢 Track 1: "I'm completely new to Django"
**Time: 2-3 days**

1. Start here → [[01_Project_vs_App_Structure]]
2. [[02_The_MVT_Pattern]] - Understand the pattern
3. [[03_Django_CLI_and_Manage]] - Learn essential commands
4. [[01_Model_Definitions_Fields]] - Create your first models
5. [[02_Database_Migrations]] - Migrate your database
6. [[03_QuerySets_and_Managers]] - Query your data

**Build**: A simple blog application

---

### 🟡 Track 2: "I need to build a REST API"
**Time: 3-4 days**

**Prerequisites**: Track 1 completion

1. [[01_DRF_Architecture_Overview]] - Understanding REST with Django
2. [[02_Serializers_Deep_Dive]] - Data serialization
3. [[03_API_Views_and_ViewSets]] - API endpoints
4. [[04_Authentication_Permissions]] - Secure your API

**Build**: A task management API with JWT auth

---

### 🔴 Track 3: "I'm optimizing for production"
**Time: 2 days**

**Prerequisites**: Track 1 + Track 2

1. [[04_Advanced_ORM_Optimization]] - Fix N+1 queries
2. [[02_Security_Best_Practices]] - Production security
3. [[01_Django_Signals]] - Decouple business logic
4. [[03_Async_Django_and_Channels]] - Real-time features

**Build**: Optimize an existing app + add WebSockets

---

### 🟣 Track 4: "I need to customize existing Django apps"
**Time: 1-2 days**

**Prerequisites**: Basic Django knowledge

1. [[03_Class_Based_Views]] - Override generic views
2. [[04_Middleware_Chain]] - Add cross-cutting concerns
3. [[01_Django_Signals]] - React to model changes
4. [[03_Django_CLI_and_Manage]] - Create custom commands

**Build**: Custom admin actions and management commands

---

## 📚 Content Index

### Core Foundations
- [[01_Project_vs_App_Structure]] - Project structure, settings, entry points
- [[02_The_MVT_Pattern]] - Deep dive into Model-View-Template
- [[03_Django_CLI_and_Manage]] - Essential commands and custom management

### Data & ORM
- [[01_Model_Definitions_Fields]] - Field types, relationships, validators
- [[02_Database_Migrations]] - Migration system internals
- [[03_QuerySets_and_Managers]] - Query patterns and custom managers
- [[04_Advanced_ORM_Optimization]] - Performance optimization

### Views & Routing
- [[01_URL_Routing_and_Resolvers]] - URL patterns, converters, namespaces
- [[02_Function_Based_Views]] - FBV patterns and decorators
- [[03_Class_Based_Views]] - CBV hierarchy and mixins
- [[04_Middleware_Chain]] - Custom middleware creation

### Django REST Framework
- [[01_DRF_Architecture_Overview]] - REST concepts with Django
- [[02_Serializers_Deep_Dive]] - Serialization and validation
- [[03_API_Views_and_ViewSets]] - API view patterns
- [[04_Authentication_Permissions]] - Authentication and permissions

### Advanced & Ecosystem
- [[01_Django_Signals]] - Event-driven programming
- [[02_Security_Best_Practices]] - Security hardening
- [[03_Async_Django_and_Channels]] - Async views and WebSockets

## 🛠️ Quick Reference

### Essential Commands
```bash
# Project management
django-admin startproject project_name
python manage.py startapp app_name
python manage.py runserver

# Database
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser

# Debug
python manage.py shell
python manage.py check
```

### Common Patterns
- **FBV**: Use for simple, stateless views
- **CBV**: Use for CRUD operations and reusable behavior
- **DRF ViewSet**: Use for REST APIs with standard actions
- **Custom Manager**: Use for complex query logic

## 🔗 External Resources

- [Official Documentation](https://docs.djangoproject.com/)
- [Django REST Framework Docs](https://www.django-rest-framework.org/)
- [Django Girls Tutorial](https://tutorial.djangogirls.org/) - Great for beginners
- [Classy Class-Based Views](https://ccbv.co.uk/) - CBV reference

## 📝 Notes

- All notes use 🟢 for beginner, 🟡 for intermediate, 🔴 for advanced content
- Each note includes practical examples and anti-patterns
- Focus on understanding "why" not just "how"

---

*Last updated: {{date}}*
