# CHANGELOG

## 2026-12-09 — Fase 1 (planificación y arquitectura)
- Auditoría de viabilidad y recorte del alcance del MVP.
- Esquema Prisma del núcleo: users, organizations, memberships, workspaces,
  projects, tasks, datasets, dataset_imports, audit_logs.
- Aislamiento por `organizationId` en todas las tablas de negocio.
- Estructura de carpetas y guía de arranque (README).
- PROJECT_CONTEXT.md creado.

## 2026-12-09 — Fase 2 (demo local de cuentas y empresas)
- levelup.html: registro/entrada, creación de empresa, roles (Owner/Admin/Manager/Member).
- Permisos comprobados en el navegador (demo). Pendiente: servidor real con Auth.js.
- Projects: crear tareas y mover en Kanban, guardado por empresa. Team: añadir miembros y cambiar roles. Settings.
- Datos guardados solo en localStorage. Sin contraseña. No es seguro.

## 2026-12-09 — Fase 10 adelantada (demo local)
- Rediseño oscuro con menú flotante, aurora, anillos, partículas y animaciones.
- Analytics con datos reales (tareas y último CSV importado).
- Automations: 3 reglas simples y seguras (tareas vencidas, límite en curso, tarea completada).
- Notificaciones (campana) y fecha límite en tareas.
- Todo en localStorage, sin servidor.

## 2026-12-09 — Documents y preparación comercial/seguridad
- Documents (demo local): registro de metadatos con tipos y tamaño limitados; el contenido no se guarda.
- Nuevo: docs/VALIDACION_COMERCIAL.md (guion de entrevistas, piloto, señales de decisión).
- Nuevo: docs/SEGURIDAD.md (checklist para backend, RGPD y pruebas).
- Decisión: Excel no se importa en el prototipo; se hará en el servidor con librería actualizada.
