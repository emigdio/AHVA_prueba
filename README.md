# AHVA - Prueba técnica

Este repositorio contiene una solución de prueba técnica desarrollada con ASP.NET Core en el backend y Bootstrap en el frontend, con una interacción básica del lado del cliente y persistencia en SQL Server.

## Tecnologías utilizadas

- Backend: ASP.NET Core
- Frontend: Bootstrap, JavaScript o TypeScript
- Base de datos: SQL Server
- ORM: Entity Framework Core
- Despliegue: ejecución local

## Estructura del proyecto

- AHVA_api/: API desarrollada en ASP.NET Core
- ahva-web/: frontend con Bootstrap y Vite

## Requisitos previos

- .NET SDK 10
- Node.js y npm
- SQL Server instalado o en ejecución localmente
- Herramienta de gestión de base de datos opcional como SQL Server Management Studio

## Configuración de la base de datos

1. Asegúrate de tener una instancia de SQL Server disponible.
2. Crea una base de datos llamada AhvaDb o ajusta la cadena de conexión en la API.
3. Si usas migraciones, puedes aplicar la base de datos con:

```bash
dotnet ef database update --project AHVA_api
```

## Ejecución local

### 1. Backend

```bash
cd AHVA_api
dotnet restore
dotnet run
```

La API quedará disponible en la URL indicada por la consola.

### 2. Frontend

```bash
cd ahva-web
npm install
npm run dev
```

El frontend se abrirá normalmente en un puerto local de Vite.

## Funcionalidades incluidas

- Validación de usuario
- Manejo de errores y mensajes de validación
- Flujo de mensajes simple dentro de la aplicación
- Interacción del lado del cliente con Bootstrap y JavaScript/TypeScript

## Notas

Este proyecto está pensado para ser ejecutado de forma local, sin necesidad de despliegue en internet.

## Autor

Proyecto desarrollado como parte de una prueba técnica.
