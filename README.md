# Práctica final DevOps

Aplicación Node.js y Express que responde `Hola mundo`. GitHub Actions ejecuta
la prueba, publica la imagen en Docker Hub y despliega esa imagen en Render.

## Ejecución local

Requiere Node.js 22 o superior.

```sh
npm ci
npm test
npm start
```

La aplicación escucha en `http://localhost:3000` o en el puerto indicado por
la variable `PORT`.

## Docker

```sh
docker build -t practica-final-devops .
docker run --rm -p 3000:3000 practica-final-devops
```

## Configuración de CI/CD

1. Cree en Docker Hub el repositorio público `juliorijo/practica-final-devops`.
2. Cree en Render un servicio web **nuevo** basado en la imagen pública
   `docker.io/juliorijo/practica-final-devops:latest`.
3. En **Settings → Secrets and variables → Actions** de este repositorio,
   configure los secretos `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN` (con permiso
   de escritura en Docker Hub) y `RENDER_API_KEY`. En la pestaña **Variables**,
   configure `RENDER_SERVICE_ID` con el ID del servicio nuevo. No incluya
   credenciales en el código ni las comparta en mensajes.
4. Un push a `main`, o la ejecución manual de **CI/CD** en esa rama, ejecuta las
   pruebas antes de publicar la imagen. Si la publicación tiene éxito, Render
   despliega el digest de esa imagen y el flujo espera el estado `live`.
