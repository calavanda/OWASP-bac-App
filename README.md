# Guía de Ejecución Local

## Prerrequisitos

- Node.js (v16+)
- npm

## Instalación

1. **Clonar/Descargar** el proyecto.
2. **Instalar Backend**:
   ```bash
   cd backend
   npm install
   ```
3. **Instalar Frontend**:
   ```bash
   cd frontend
   npm install
   ```

## Ejecución

1. **Iniciar Backend**:
   Desde la carpeta `backend`:

   ```bash
   node server.js
   ```

   El servidor correrá en `http://localhost:5000`.

2. **Iniciar Frontend**:
   Desde la carpeta `frontend`:
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en la URL que indique Vite (usualmente `http://localhost:5173`).

---

## Cuentas de Prueba

| Usuario    | Contraseña  | Rol        |
| ---------- | ----------- | ---------- |
| usuario1   | contraseña1 | user       |
| premium1   | premium123  | premium    |
| admin      | admin123    | admin      |
| superadmin | super123    | superadmin |

> [!WARNING] > **RECORDATORIO:** Las contraseñas se guardan en texto plano. Esta app es SOLO para fines educativos.
