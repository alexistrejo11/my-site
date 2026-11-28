# Image Commands: build, pull, push, rmi

> Day-to-day image workflow: build or pull, tag for registry, push, prune old layers.

---

## build

```bash
docker build -t myapp:local .
docker build -f docker/Dockerfile.prod --target runtime -t myapp:prod .
docker build --build-arg VERSION=1.0 -t myapp:1.0 .
```

BuildKit: `DOCKER_BUILDKIT=1 docker build …`

---

## pull / push

```bash
docker pull nginx:1.25
docker tag myapp:local registry.example.com/team/myapp:1.0
docker push registry.example.com/team/myapp:1.0
```

Login: `docker login registry.example.com`

---

## rmi / prune

```bash
docker rmi myapp:old
docker image prune        # dangling
docker image prune -a     # unused images
```

Can't remove image if a container still references it (`docker ps -a`).

---

## Related notes

- [[02_Images/03_Tags_and_Digests]]
- [[09_Registries_and_Distribution/03_Image_Publishing_Workflow]]
- [[00_Docker_MOC]]
