
# Hola Mundo DevOps: CI/CD con GitHub Actions

Práctica final del curso de DevOps. Es una aplicación web "Hola Mundo" hecha con **Node.js y Express**, con pruebas unitarias, empaquetada en **Docker** y desplegada automáticamente en **Render** mediante un pipeline de **GitHub Actions**.

## Enlaces

| Recurso | URL |
|---|---|
| Aplicación en producción | https://TU-SERVICIO.onrender.com |
| Imagen en Docker Hub | https://hub.docker.com/r/ronaldosg/hola-mundo-devops |
| Repositorio | https://github.com/Ronaldosolano04/NOMBRE-DE-TU-REPO |

> Nota: la aplicación corre en el plan gratuito de Render, por lo que puede tardar hasta ~50 segundos en responder si estuvo inactiva.

## Tecnologías

- **Node.js 20** y **Express 5**: aplicación web
- **Jest** y **Supertest**: pruebas unitarias
- **Docker**: contenedor de la aplicación
- **GitHub Actions**: integración y entrega continua
- **Docker Hub**: registro de imágenes
- **Render**: hosting en producción

## Estructura del proyecto

```text
.
├── .github/
│   └── workflows/
│       └── ci-cd.yml      # Pipeline de CI/CD
├── app.js                 # Aplicación Express (rutas)
├── app.test.js            # Prueba unitaria
├── server.js              # Arranque del servidor
├── Dockerfile             # Imagen de Docker
├── .dockerignore
├── .gitignore
├── package.json
└── package-lock.json
```

## Ejecutar localmente

### Con Node.js

```bash
git clone https://github.com/Ronaldosolano04/NOMBRE-DE-TU-REPO.git
cd NOMBRE-DE-TU-REPO
npm install
npm start
```

Abre http://localhost:3000 en el navegador.

### Con Docker

```bash
docker build -t hola-mundo-devops .
docker run -p 3000:3000 hola-mundo-devops
```

También puedes usar la imagen publicada:

```bash
docker run -p 3000:3000 ronaldosg/hola-mundo-devops:latest
```

## Pruebas unitarias

```bash
npm test
```

La prueba (`app.test.js`) usa Supertest para hacer una petición `GET /` y verifica que la respuesta tenga código 200 y contenga el saludo esperado.

## Pipeline CI/CD

El archivo `.github/workflows/ci-cd.yml` se ejecuta en cada `push` a la rama `main` y consta de tres jobs encadenados:

```text
push a main
    │
    ▼
┌─────────────────────────────┐
│ 1. test                     │  Instala dependencias (npm ci)
│                             │  y ejecuta las pruebas (npm test)
└──────────────┬──────────────┘
               ▼
┌─────────────────────────────┐
│ 2. docker                   │  Construye la imagen y la sube
│                             │  a Docker Hub
└──────────────┬──────────────┘
               ▼
┌─────────────────────────────┐
│ 3. deploy                   │  Dispara el Deploy Hook de Render
│                             │  para publicar en producción
└─────────────────────────────┘
```

Cada job depende del anterior: si las pruebas fallan, no se construye la imagen ni se despliega nada.

### Secretos requeridos

Configurados en **Settings → Secrets and variables → Actions** del repositorio:

| Secreto | Descripción |
|---|---|
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Token de acceso de Docker Hub |
| `RENDER_DEPLOY_HOOK` | URL del Deploy Hook del servicio en Render |

## Autor

**Ronaldo Solano**

Práctica final: DevOps CI/CD con GitHub
