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

> **Nota sobre `./src`:** Portainer clona el repo en su volumen de datos. Para que el bind mount relativo funcione, en Portainer Business activa *Enable relative path volumes* y define la ruta local; en CE monta el volumen de datos de Portainer en la misma ruta del host que usa dentro del contenedor.

## Probar el polling

Edita `VERSION` en `src/app.js`, haz commit y push. Tras el intervalo configurado, Portainer redesplegará y verás la nueva versión.
