# LEVELUP

SaaS B2B para centralizar la operativa de una empresa.
Contexto completo: `docs/PROJECT_CONTEXT.md` · Cambios: `docs/CHANGELOG.md`

## Estructura de carpetas

```
levelup/
├─ docs/                 PROJECT_CONTEXT.md, CHANGELOG.md
├─ prisma/               schema.prisma (base de datos)
├─ src/
│  ├─ app/               páginas y rutas API (Next.js)
│  ├─ components/        piezas de interfaz reutilizables
│  ├─ modules/           una carpeta por módulo (projects, data-center, team...)
│  ├─ lib/               db.ts, auth.ts, validaciones
│  └─ styles/            estilos globales y colores
├─ .env                  secretos (NO se sube a GitHub)
└─ README.md
```

## Cómo arrancar (en un entorno de navegador, ej. GitHub Codespaces)

1. Crear el proyecto Next.js:
```
npx create-next-app@latest levelup --typescript --tailwind --app --src-dir
cd levelup
```

2. Instalar Prisma y Zod:
```
npm install prisma @prisma/client zod
```

3. Copiar `prisma/schema.prisma` de este paquete a tu carpeta `prisma/`.

4. Crear el archivo `.env` con tu base de datos
(gratis en neon.tech o supabase.com):
```
DATABASE_URL="postgresql://USUARIO:CLAVE@HOST/NOMBRE_BD"
```

5. Crear las tablas:
```
npx prisma migrate dev --name inicio
```

6. Arrancar:
```
npm run dev
```

Si el paso 5 termina sin errores, la Fase 1 está cerrada.
