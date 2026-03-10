# Guía Educativa: OWASP Broken Access Control (BAC)

Esta aplicación demuestra varias facetas de la vulnerabilidad número 1 del OWASP Top 10:2021. El Control de Acceso Deficiente ocurre cuando las restricciones sobre lo que los usuarios autenticados pueden hacer no se aplican correctamente.

## 1. IDOR (Insecure Direct Object References)

### Qué es:

Ocurre cuando una aplicación utiliza un identificador proporcionado por el usuario para acceder directamente a un objeto (un registro de base de datos, un archivo) sin verificar la autorización.

### Dónde verlo en la App:

- **Perfil de Usuario:** Cambia el parámetro `?id=X` en la URL.
- **Archivos:** El sistema permite consultar archivos de cualquier ID de usuario vía parámetros de consulta (`/api/files?userId=1`).

### Código Vulnerable (Node.js):

```javascript
app.get("/api/user/:id", (req, res) => {
  const user = db
    .prepare("SELECT * FROM users WHERE id = ?")
    .get(req.params.id);
  res.json(user); // Retorna cualquier usuario
});
```

### Solución:

Validar que el objeto solicitado pertenezca al usuario de la sesión actual.

```javascript
app.get("/api/user/:id", (req, res) => {
  if (req.params.id !== req.session.userId) {
    return res.status(403).send("Acceso Prohibido");
  }
  // ...
});
```

---

## 2. Escalada de Privilegios Vertical

### Qué es:

Un usuario con pocos privilegios (ej. `user`) logra acceder a funciones reservadas para roles superiores (ej. `admin`).

### Dónde verlo en la App:

- **Panel de Admin:** El acceso al panel de administración se basa únicamente en el valor de una cookie llamada `role`.

### Cómo explotarlo:

1. Entra como `usuario1`.
2. Abre las Herramientas de Desarrollador (F12) -> Application -> Cookies.
3. Cambia el valor de la cookie `role` de `user` a `admin`.
4. Refresca la página y accede al menú "Admin Panel".

---

## 3. Manipulación de Parámetros de Configuración

### Qué es:

Permitir que el usuario defina sus propios privilegios a través de parámetros que no deberían ser alterados.

### Dónde verlo en la App:

- En la API `/api/settings`, el servidor acepta un campo `role` en el cuerpo de la solicitud POST y actualiza la base de datos sin preguntar si el usuario tiene permiso para promoverse a sí mismo.

---

## 4. Configuración Incórecta de CORS

### Qué es:

Cross-Origin Resource Sharing (CORS) mal configurado permite que sitios web maliciosos realicen solicitudes a la API con las credenciales del usuario.

### Demo:

El servidor tiene un CORS que acepta `*` (cualquier origen), lo que facilita ataques de CSRF en combinación con Broken Access Control.
