# MusicBox UI

Interfaz de usuario para la aplicación MusicBox (Spotify-Lite), desarrollada con React, Vite y CSS Vanilla.

## Configuración y Ejecución

### 1. Instalar Dependencias

Instala las dependencias del proyecto utilizando npm:

```bash
npm install
```

### 2. Configurar Variable de Entorno

Crea un archivo `.env` en la raíz del proyecto para definir la URL del API del backend. Puedes basarte en el archivo `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### 3. Iniciar el Servidor de Desarrollo

Inicia la aplicación en modo desarrollo local:

```bash
npm run dev
```

Por defecto, la aplicación estará disponible en `http://localhost:5173`.

---

## Comandos Disponibles

### Pruebas Automatizadas

Para ejecutar la suite de pruebas unitarias y de integración de Vitest (en modo de ejecución única, no interactiva):

```bash
npm run test
```

### Calidad de Código (Linter)

Para analizar el código en busca de problemas de formato o buenas prácticas:

```bash
npm run lint
```

### Construcción para Producción

Para compilar el proyecto optimizado para producción:

```bash
npm run build
```
