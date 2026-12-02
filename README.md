# EjemploDespliegueContinuo

Práctica de despliegue continuo con **Portainer** y polling de GitHub.

## Estructura

```
.
├── docker-compose.yml   # nginx:alpine sirviendo ./src (sin Dockerfile)
└── src/
    ├── index.html
    └── app.js
```

## Configuración en Portainer

1. **Stacks → Add stack → Repository**.
2. Repository URL: `https://github.com/<usuario>/EjemploDespliegueContinuo` (si es privado, activa *Authentication* con un PAT).
3. Repository reference: `refs/heads/main`.
4. Compose path: `docker-compose.yml`.
5. Activa **GitOps updates** → *Mechanism: Polling* → intervalo (p. ej. `1m`). Opcional: *Re-pull image* y *Force redeployment*.
6. **Deploy the stack** y abre `http://<host>:8080`.

> **Cómo se sirve `src`:** un bind mount `./src` no funciona en Portainer (la ruta se resuelve en el host de Docker y nginx devuelve 403 al encontrar la carpeta vacía). Por eso el servicio `git-sync` (`alpine/git`) clona el repo, copia `src/` a un volumen con nombre y termina; `web` (nginx) sirve ese volumen. Se ejecuta en cada redespliegue, así que activa **Force redeployment** en el polling para que se vuelva a clonar tras cada commit.
>
> Si usas otro repositorio, cambia la URL del `git clone` en `docker-compose.yml`.

## Probar el polling

Edita `VERSION` en `src/app.js`, haz commit y push. Tras el intervalo configurado, Portainer redesplegará y verás la nueva versión.
