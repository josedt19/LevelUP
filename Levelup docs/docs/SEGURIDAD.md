# LEVELUP — Checklist de seguridad (para Fases 6, 7 y 11)

El prototipo actual (levelup.html) NO es seguro: guarda todo en el navegador y
comprueba permisos solo en la página. Esta lista define lo que debe cumplir la
versión con servidor antes de usar datos reales.

## Cuentas y sesiones
- [ ] Contraseñas con hash (Auth.js con proveedor de credenciales o enlace por correo).
- [ ] Sesiones con cookies seguras (HttpOnly, Secure, SameSite).
- [ ] Límite de intentos de acceso (rate limiting).

## Aislamiento entre empresas
- [ ] Toda consulta filtra por `organizationId`.
- [ ] Prueba automática: un usuario de la empresa A no puede leer ni cambiar datos de la B.
- [ ] Ningún identificador de otra empresa se acepta desde el navegador sin comprobarlo.

## Permisos
- [ ] Cada acción comprueba el rol en el servidor (Owner, Admin, Manager, Member).
- [ ] Tabla de permisos única (la misma que usa el prototipo: `PERMISSIONS`).

## Datos de entrada
- [ ] Validar todo con Zod (tipos, longitudes, formatos).
- [ ] Consultas con Prisma (sin SQL escrito a mano con datos del usuario).
- [ ] Mostrar texto siempre como texto, nunca como HTML.

## Archivos (CSV, Excel, documentos)
- [ ] Límite de tamaño y lista de tipos permitidos (ya definidos en el prototipo).
- [ ] Leer Excel solo en el servidor, con una librería actualizada y revisada.
- [ ] Nunca ejecutar el contenido; guardar en almacenamiento externo (S3 o R2) con acceso controlado.
- [ ] Análisis antivirus si se comparten archivos entre usuarios.

## Secretos y configuración
- [ ] Claves solo en variables de entorno (`.env`, nunca en GitHub).
- [ ] `.env` dentro de `.gitignore`.
- [ ] Cabeceras de seguridad (CSP, HSTS) y HTTPS en todo.

## Datos y RGPD
- [ ] Registro de actividad (audit_logs) de acciones importantes.
- [ ] Exportar y borrar los datos de una empresa a petición.
- [ ] Política de conservación y aviso de privacidad.
- [ ] Copias de seguridad automáticas y prueba de restauración.
- [ ] Sin datos reales de clientes en demos.

## Pruebas antes de lanzar
- [ ] Pruebas de permisos y de aislamiento entre empresas.
- [ ] Pruebas de importación con archivos mal formados.
- [ ] Revisión de dependencias (`npm audit`).
- [ ] Prueba de rendimiento del Orbit en móvil de gama baja.
