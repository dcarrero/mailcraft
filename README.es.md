<div align="center">

# MailCraft

**Editor de plantillas de email de código abierto, con editor visual de arrastrar y soltar y motor React Email.**

[Changelog](CHANGELOG.md) · [Seguridad](SECURITY.md) · [Contribuir](CONTRIBUTING.md) · [English](README.md)

![Versión](https://img.shields.io/badge/versi%C3%B3n-0.10.0-B8401F) ![Licencia: AGPL-3.0](https://img.shields.io/badge/licencia-AGPL--3.0-blue) ![Next.js 16](https://img.shields.io/badge/Next.js-16-black)

</div>

---

MailCraft sirve para diseñar emails HTML responsive sin escribir código. Montas el email con bloques, ves el resultado al momento y exportas HTML limpio, texto plano o JSX de React Email. Es software libre, publicado con licencia AGPL-3.0.

![Editor visual de MailCraft: lista de bloques, lienzo del email y panel de propiedades](docs/screenshots/editor-visual.webp)

## Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/editor-preview.webp" alt="Vista previa del email tal como se enviará"><br><sub><b>Vista previa</b>: el email tal como se enviará</sub></td>
    <td width="50%"><img src="docs/screenshots/editor-code.webp" alt="JSX de React Email generado a partir del diseño visual"><br><sub><b>Código</b>: JSX de React Email, HTML y texto plano, generados mientras editas</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/gallery.webp" alt="Galería de plantillas de email listas para usar, por categorías"><br><sub><b>Galería</b>: 27 plantillas para empezar, por categorías</sub></td>
    <td width="50%"><img src="docs/screenshots/export.webp" alt="Ventana de exportación con descargas en HTML y texto plano"><br><sub><b>Exportar</b>: descarga HTML o texto plano, o envía un email de prueba</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/brand-kit.webp" alt="Kits de marca con colores principal y secundario y tipografía"><br><sub><b>Kit de marca</b>: tus colores y fuentes, aplicables a cualquier plantilla</sub></td>
    <td width="50%"></td>
  </tr>
</table>

## Funciones

- **Editor visual** con 30 tipos de bloque: texto, títulos, botones, imágenes, columnas, tablas, tarjetas, hero, vídeo, cita, cuenta atrás, valoración, progreso, etiqueta, acordeón, mapa, firma, menú, HTML libre y más
- **Arrastrar y soltar** desde la barra lateral, entre columnas y dentro del lienzo, con deshacer y rehacer
- **Cabeceras y pies prediseñados**: 12 diseños de cabecera y 10 de pie
- **Cinco vistas**: Visual, Vista previa, React JSX, HTML y Texto plano
- **Interfaz en castellano e inglés**: sigue el idioma del navegador y se puede cambiar en Ajustes o en el pie de página
- **Galería** de 27 plantillas listas para usar (bienvenida, transaccionales, newsletter, marketing, notificaciones…) que se clonan con un clic
- **Kits de marca**: colores, logo, tipografías y pie que se aplican a toda la plantilla, con 20 kits predefinidos y 29 fuentes
- **Exportación** a HTML o texto plano, y envío de un email de prueba a tu propia dirección
- **Acceso** con enlace mágico (SMTP o Resend), Google o GitHub

## Tecnología

| Área | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Estilos | Tailwind CSS 4, shadcn/ui |
| Motor de email | React Email |
| Base de datos | PostgreSQL con Prisma 7 |
| Autenticación | Auth.js (NextAuth v5) |
| Editor | dnd-kit, CodeMirror 6 |
| Tests | Vitest |

## Puesta en marcha

Necesitas **Node.js 22 o superior** y una base de datos **PostgreSQL**.

```bash
git clone https://github.com/dcarrero/mailcraft.git
cd mailcraft
npm install
cp .env.example .env        # después edita DATABASE_URL y AUTH_SECRET
npx prisma migrate deploy
npm run dev
```

Abre <http://localhost:3000>. Para entrar en local sin enviar emails, añade `ENABLE_DEV_LOGIN="true"` al `.env`: solo funciona en desarrollo y te deja entrar con cualquier dirección. Si no configuras el envío de email, los enlaces mágicos se muestran en la consola.

### Con Docker

```bash
docker compose up --build
```

La app queda en <http://localhost:8201> con su propio PostgreSQL. Antes define `POSTGRES_PASSWORD` y `AUTH_SECRET` en el `.env`. Esta configuración es **solo para desarrollo local**: activa el login de desarrollo.

## Configuración

Todas las variables están explicadas en [`.env.example`](.env.example).

| Variable | Obligatoria | Para qué sirve |
|---|---|---|
| `DATABASE_URL` | Sí | Cadena de conexión de PostgreSQL |
| `AUTH_SECRET` | Sí | Secreto de las sesiones. Se genera con `openssl rand -base64 32` |
| `AUTH_URL` | Sí (producción) | URL pública del sitio |
| `NEXT_PUBLIC_SITE_URL` | No | URL pública para metadatos, sitemap y emails. Por defecto, `AUTH_URL`. Se lee al compilar |
| `EMAIL_FROM` | No | Remitente, p. ej. `MailCraft <noreply@tu-dominio.com>`. Por defecto, `noreply@` tu dominio |
| `AUTH_TRUST_HOST` | Detrás de un proxy | `true` si la app va detrás de nginx o similar |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Una opción de email | Envío por cualquier servidor SMTP |
| `AUTH_RESEND_KEY` | Una opción de email | Envío con [Resend](https://resend.com) |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | No | Acceso con Google |
| `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` | No | Acceso con GitHub |
| `MAGIC_LINK_DAILY_LIMIT` | No | Tope diario global de emails de acceso (80 por defecto) |
| `TEST_EMAIL_GLOBAL_DAILY_LIMIT` | No | Tope diario global de emails de prueba (20 por defecto) |
| `TRUSTED_IP_HEADER` | No | Cabecera con la IP real del cliente, p. ej. `cf-connecting-ip` con Cloudflare |
| `NEXT_PUBLIC_GA_ID` | No | ID de Google Analytics 4 (sin cookies). Se lee al compilar |
| `ENABLE_DEV_LOGIN` | No | `true` activa el acceso instantáneo. En producción se ignora |
| `LEGAL_OPERATOR_NAME`, `LEGAL_OPERATOR_ADDRESS`, `LEGAL_CONTACT_EMAIL`, `LEGAL_JURISDICTION`… | Antes de abrir al público | Tus datos para las páginas legales (ver más abajo) |

## Despliegue

### Easypanel

El repositorio incluye un [`Dockerfile`](Dockerfile) de producción, así que Easypanel lo compila directamente:

1. En tu proyecto, añade un servicio **Postgres** y copia su URL de conexión interna.
2. Añade un servicio **App**. Como origen, elige este repositorio de GitHub (o tu fork), rama `main`. Como método de compilación, **Dockerfile** (ruta `Dockerfile`).
3. En **Environment**, define como mínimo:
   ```
   DATABASE_URL=postgresql://...        # URL interna del servicio Postgres
   AUTH_SECRET=...                      # openssl rand -base64 32
   AUTH_URL=https://tu-dominio.com
   AUTH_TRUST_HOST=true
   NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
   ```
   además de una opción de email (`SMTP_*` o `AUTH_RESEND_KEY`) y `EMAIL_FROM`. Las variables `NEXT_PUBLIC_*` se usan al compilar, así que vuelve a desplegar si las cambias.
4. En **Domains**, añade tu dominio apuntando al puerto **3000**.
5. Despliega. Cada vez que arranca, el contenedor aplica las migraciones pendientes (con un script pequeño compatible con `prisma migrate deploy`, así la imagen no lleva la CLI de Prisma) y luego levanta el servidor. Con `RUN_MIGRATIONS=false` te saltas ese paso.

### Docker

```bash
docker build -t mailcraft --build-arg NEXT_PUBLIC_SITE_URL=https://tu-dominio.com .
docker run -p 3000:3000 --env-file .env mailcraft
```

Ponla detrás de un proxy inverso (Easypanel, Coolify y Dokploy ya lo hacen): la app se fía del `X-Forwarded-For` del proxy para los límites por IP. La imagen se ejecuta sin privilegios de root, tiene comprobación de salud y aplica las migraciones al arrancar. Sirve igual para Coolify, Dokploy o cualquier plataforma de contenedores.

### Node.js

```bash
npm ci
npx prisma generate
npx prisma migrate deploy
npm run build
node .next/standalone/server.js   # copia public/ y .next/static/ a su lado
```

Detrás de un proxy inverso, define `AUTH_URL`, `AUTH_SECRET` y `AUTH_TRUST_HOST=true`, y comprueba que el proxy envía `X-Real-IP` para que los límites de envío vean la IP real del cliente.

## Páginas legales

`/legal`, `/privacy`, `/terms` y `/cookies` son **plantillas genéricas**. Toman tus datos de las variables `LEGAL_*` de [`.env.example`](.env.example) y solo nombran los proveedores que usa de verdad tu instalación (email, OAuth, analítica). Mientras no definas `LEGAL_OPERATOR_NAME` y `LEGAL_CONTACT_EMAIL`, muestran un aviso. No son asesoramiento legal: haz que las revisen para tu país antes de abrir al público.

## Cómo se renderiza sin riesgos

Las plantillas se guardan como un documento visual (JSON). En el servidor, ese documento se convierte en JSX de React Email y lo procesa un **intérprete seguro** (`src/lib/rendering/safe-jsx-renderer.tsx`): lee el JSX con Babel y solo entiende elementos permitidos, valores literales y objetos simples. El servidor nunca ejecuta el código de una plantilla: ni `eval`, ni `new Function`, ni `vm`. Las vistas previas se muestran en iframes aislados y sin scripts. Los tests de seguridad están en `src/lib/rendering/__tests__/`.

## Estructura del proyecto

```
src/
├── app/                  # Rutas, páginas y endpoints (App Router)
│   ├── (auth)/           # Login y verificación
│   ├── (dashboard)/      # Panel, plantillas, galería, kits de marca, ajustes
│   └── api/              # Auth, compilación de vistas previas, galería
├── components/           # Editor, galería, kits de marca, exportación, UI
├── lib/
│   ├── auth/             # Configuración de Auth.js
│   ├── rendering/        # Intérprete seguro y tests de seguridad
│   ├── templates/        # Plantillas de la galería y server actions
│   ├── validation/       # Esquemas Zod de las server actions
│   └── ...               # Email, exportación, kits de marca, límites, planes
└── generated/prisma/     # Cliente de Prisma generado (no se sube al repo)
prisma/                   # Esquema y migraciones
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en el puerto 3000 |
| `npm run build` | Compilación de producción |
| `npm run start` | Arranca la compilación de producción |
| `npm run test` | Ejecuta los tests (Vitest) |
| `npm run lint` | ESLint |

## Contribuir

Las incidencias y los pull requests son bienvenidos. Lee antes [CONTRIBUTING.md](CONTRIBUTING.md). Si encuentras una vulnerabilidad, sigue [SECURITY.md](SECURITY.md) y no abras una incidencia pública.

## Licencia

MailCraft es software libre publicado con la [GNU Affero General Public License v3.0](LICENSE). Puedes usarlo, modificarlo y alojarlo tú mismo. Si ofreces una versión modificada como servicio en red, la AGPL te obliga a poner tu código fuente a disposición de sus usuarios.

## Autor

Creado y mantenido por **David Carrero F-B** ([@dcarrero](https://github.com/dcarrero)).

Hecho con ❤️ desde Madrid y Herencia (Ciudad Real).

## Patrocinadores

MailCraft existe gracias a:

- **[ColorVivo.com](https://colorvivo.com)**: Color Vivo Internet, SL, la empresa detrás de MailCraft.
- **[Stackscale.com](https://stackscale.com)**: infraestructura europea de cloud privado y bare-metal.
