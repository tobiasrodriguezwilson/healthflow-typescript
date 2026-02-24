# 🏥 HealthFlow - Gestión de Turnos Médicos

Sistema integral desarrollado en **TypeScript** siguiendo el patrón **MVC** y utilizando **Prisma ORM**.

## 📂 Estructura del Proyecto (Basada en clase)
- `/src/controladores`: Lógica de autenticación y turnos.
- `/src/routes`: Definición de endpoints de la API.
- `/prisma`: Configuración de base de datos SQLite y modelos.
- `/public`: Interfaz de usuario con estilos CSS modernos.

## 🛠️ Tecnologías
- **Backend:** Node.js + Express + TypeScript.
- **Base de Datos:** SQLite gestionada con Prisma.
- **Frontend:** HTML5, CSS3 (Custom Properties) y Fetch API.

## 🚀 Ejecución
1. Instalar dependencias: `npm install`
2. Configurar DB: `npx prisma migrate dev`
3. Iniciar: `npx tsx src/app.ts`
