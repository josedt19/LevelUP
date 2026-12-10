# LEVELUP — PROJECT_CONTEXT

Última actualización: 2026-12-09 (Fase 1)

## 1. Visión
SaaS B2B por suscripción: "Todo lo que ocurre en tu empresa, conectado en un solo lugar."
Para pymes, comercios, marcas y profesionales. Meta: empresa tecnológica real.
La visión del brief maestro tiene prioridad sobre cualquier sugerencia puntual.

## 2. Decisiones técnicas
- Monolito modular: Next.js + TypeScript + Tailwind.
- PostgreSQL + Prisma. Auth.js (Fase 2). Zod para validar.
- Aislamiento: toda tabla de negocio lleva `organizationId`.
- Permisos comprobados en el servidor, nunca solo en el frontend.
- Sin microservicios.

## 3. Decisiones de diseño
- Premium, minimalista, modo claro y oscuro.
- Verde #24B47E, fondo #F7F8F7, oscuro #101412, texto #171A18.
- Fuente: Inter (o Geist).

## 4. Alcance del MVP (recortado)
Auth + empresas, Projects/Tareas (lista y Kanban), Data Center (CSV/Excel),
Analytics básico, Team con roles, Landing, Orbit.
Automations e Integrations: solo "próximamente", sin simularlas.

## 5. Estado
| Funcionalidad | Estado |
|---|---|
| Esquema de base de datos (núcleo) | Escrito, sin probar |
| Estructura de carpetas | Definida |
| Prototipo visual (levelup.html): landing, Orbit, Kanban, CSV, cuentas demo | Hecho como demo local |
| Analytics, Automations y notificaciones (demo local) | Hecho como demo |
| Documents (registro de metadatos, demo local) | Hecho como demo |
| Servidor, PostgreSQL, Auth.js real, Excel, Integrations, descarga de informes, almacenamiento de archivos | Pendiente |

## 6. Hipótesis pendiente de confirmar
Nicho para validar: pymes que trabajan con Excel. (Asumido, sin confirmar.)

## 7. Problemas conocidos
- El esquema aún no se ha ejecutado contra una base de datos real.
- Falta confirmar el entorno de desarrollo (Codespaces o similar).

## 8. Oportunidades comerciales
- Importar Excel y ver KPIs como gancho de entrada.
- Pilotos gratis con 3-5 empresas.

## 9. Siguiente tarea
Fase 1 (cierre): crear el proyecto Next.js, instalar Prisma, ejecutar la
primera migración y comprobar que funciona. Después, Fase 2.
