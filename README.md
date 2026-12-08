README
Con Docker
docker build -t hola-mundo-devops .
docker run -p 3000:3000 hola-mundo-devops
​
También puedes usar la imagen publicada:
docker run -p 3000:3000 ronaldosg/hola-mundo-devops:latest
​
Pruebas unitarias
npm test
​
La prueba (app.test.js) usa Supertest para hacer una petición GET / y verifica que la respuesta tenga código 200 y contenga el saludo esperado.
Pipeline CI/CD
El archivo .github/workflows/ci-cd.yml se ejecuta en cada push a la rama main y consta de tres jobs encadenados:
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
​
Cada job depende del anterior: si las pruebas fallan, no se construye la imagen ni se despliega nada.
Secretos requeridos
Configurados en Settings → Secrets and variables → Actions del repositorio:
Secreto
Descripción
DOCKERHUB_USERNAME
Usuario de Docker Hub
DOCKERHUB_TOKEN
Token de acceso de Docker Hub
RENDER_DEPLOY_HOOK
URL del Deploy Hook del servicio en Render
Autor
Ronaldo Solano
Práctica final: DevOps CI/CD con GitHub
