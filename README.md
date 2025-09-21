# WebApp - Herramienta de Desarrollo Web (Estilo Databricks)

Este proyecto es una herramienta de desarrollo web inspirada en la funcionalidad de Jupyter y la estética de la interfaz de Databricks en modo oscuro.

## Descripción

El objetivo es construir una plataforma completa que incluya:
- Un frontend interactivo basado en React.
- Un backend potente con FastAPI para la ejecución de código.
- Gestión de archivos emulando DBFS con MinIO.
- Soporte para tablas Delta Lake.
- Y mucho más.

Este repositorio contiene el código fuente para el frontend y el backend de la aplicación.

## Getting Started

Para levantar el entorno de desarrollo localmente, necesitarás tener `Docker` y `Docker Compose` instalados en tu sistema.

### Ejecución

1. **Clona el repositorio:**
   ```sh
   git clone <URL_DEL_REPOSITORIO>
   cd <NOMBRE_DEL_DIRECTORIO>
   ```

2. **Levanta los servicios con Docker Compose:**
   Desde la raíz del proyecto, ejecuta el siguiente comando:
   ```sh
   docker-compose up --build
   ```
   Esto construirá las imágenes de Docker para el frontend y el backend y luego iniciará los contenedores.

3. **Accede a los servicios:**
   - **Frontend**: Abre tu navegador y ve a [http://localhost:5173](http://localhost:5173)
   - **Backend**: El servidor de la API estará disponible en [http://localhost:8000](http://localhost:8000). Puedes acceder a la documentación interactiva de la API en [http://localhost:8000/docs](http://localhost:8000/docs).

¡Y eso es todo! Ahora tienes el entorno de desarrollo corriendo en tu máquina local.
