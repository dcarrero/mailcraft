// Public pages: landing, gallery, sign-in, about, footer and legal pages
const messages: Record<string, string> = {
  // Landing page
  "Get started free": "Empieza gratis",
  "Build beautiful emails,": "Crea emails preciosos",
  "visually.": "de forma visual.",
  "MailCraft is the free email template builder with a visual drag & drop editor and React Email under the hood. No design skills needed.":
    "MailCraft es el creador gratuito de plantillas de email con un editor visual de arrastrar y soltar y React Email por dentro. No necesitas saber de diseño.",
  "Start building — it's free": "Empieza a crear, es gratis",
  "MailCraft Editor": "Editor de MailCraft",
  Blocks: "Bloques",
  Properties: "Propiedades",
  "Everything you need": "Todo lo que necesitas",
  "The tools to go from blank canvas to inbox": "Las herramientas para pasar del lienzo en blanco a la bandeja de entrada",
  "Visual Editor": "Editor visual",
  "Drag, drop, customize. 16 block types from headings to buttons, columns to dividers.":
    "Arrastra, suelta y personaliza. 16 tipos de bloque: de títulos a botones, de columnas a separadores.",
  "Production-grade JSX under the hood. Every template compiles to bullet-proof HTML.":
    "JSX listo para producción por dentro. Cada plantilla se compila a un HTML a prueba de bombas.",
  "27 Templates": "27 plantillas",
  "Gallery of professionally designed templates. Pick one and make it yours.":
    "Una galería de plantillas con diseño profesional. Elige una y hazla tuya.",
  "Define your colors, fonts, and logo once. Apply your brand to any template instantly.":
    "Define tus colores, fuentes y logotipo una sola vez. Aplica tu marca a cualquier plantilla al instante.",
  "Export Anywhere": "Exporta a donde quieras",
  "Download clean HTML or send test emails. Works with every ESP on the planet.":
    "Descarga HTML limpio o envía emails de prueba. Funciona con cualquier proveedor de envío del planeta.",
  "Code View": "Vista de código",
  "See JSX, HTML, and plain text. Full CodeMirror 6 editor for developers who want control.":
    "Consulta el JSX, el HTML y el texto sin formato. Un editor CodeMirror 6 completo para desarrolladores que quieren tener el control.",
  "How it works": "Cómo funciona",
  "Three steps. Zero friction.": "Tres pasos. Cero complicaciones.",
  "Pick a template or start blank": "Elige una plantilla o empieza desde cero",
  "Choose from 27 professionally designed templates or begin with an empty canvas.":
    "Elige entre 27 plantillas con diseño profesional o empieza con un lienzo en blanco.",
  "Customize with drag & drop": "Personaliza arrastrando y soltando",
  "Add blocks, edit text, change colors. The visual editor makes it feel like designing a page, not coding a table.":
    "Añade bloques, edita textos, cambia colores. Con el editor visual es como diseñar una página, no como programar una tabla.",
  "Export HTML and send": "Exporta el HTML y envía",
  "Download the compiled HTML, copy it, or send a test email. It works in every inbox.":
    "Descarga el HTML compilado, cópialo o envía un email de prueba. Funciona en cualquier bandeja de entrada.",
  "Template gallery": "Galería de plantillas",
  "Start with something beautiful": "Empieza con algo bonito",
  "View all templates": "Ver todas las plantillas",
  "Welcome Series": "Serie de bienvenida",
  // Gallery category
  Welcome: "Bienvenida",
  Onboarding: "Primeros pasos",
  "Product Launch": "Lanzamiento de producto",
  Announcement: "Anuncio",
  "Monthly Newsletter": "Newsletter mensual",
  Roadmap: "Hoja de ruta",
  "What's coming next": "Lo que viene",
  "MailCraft is open source. Here's what's planned next.": "MailCraft es de código abierto. Esto es lo que está previsto.",
  "Live now": "Ya disponible",
  "30 block types": "30 tipos de bloque",
  "Drag & drop everywhere": "Arrastrar y soltar en todas partes",
  "Brand Kit with presets": "Kit de marca con ajustes predefinidos",
  "27-template gallery": "Galería de 27 plantillas",
  "HTML & text export": "Exportación a HTML y texto",
  "Test email sending": "Envío de emails de prueba",
  "Q2 2026": "T2 2026",
  "Q3 2026": "T3 2026",
  "Q4 2026": "T4 2026",
  "Polish & Integrate": "Pulir e integrar",
  "Image uploads (not just URLs)": "Subida de imágenes (no solo URL)",
  "API keys for developers": "Claves de API para desarrolladores",
  "Template versioning": "Versiones de plantillas",
  "More gallery templates": "Más plantillas en la galería",
  "Custom fonts upload": "Subida de fuentes propias",
  "Responsive preview (mobile)": "Vista previa adaptable (móvil)",
  "Teams & Collaboration": "Equipos y colaboración",
  "Shared folders": "Carpetas compartidas",
  "Team roles & permissions": "Roles y permisos de equipo",
  "Comments on templates": "Comentarios en plantillas",
  "Activity log": "Registro de actividad",
  "ESP integrations (Mailchimp, SendGrid)": "Integraciones con proveedores de envío (Mailchimp, SendGrid)",
  "Scale & Automate": "Escalar y automatizar",
  "AI template generation": "Generación de plantillas con IA",
  "Dynamic content (merge tags)": "Contenido dinámico (etiquetas de combinación)",
  "A/B testing previews": "Vistas previas de pruebas A/B",
  "Webhooks & automation": "Webhooks y automatización",
  "White-label option": "Opción de marca blanca",
  "Ready to build?": "¿Empezamos?",
  "Create your first email template in under five minutes. Free for up to 6 templates.":
    "Crea tu primera plantilla de email en menos de cinco minutos. Gratis hasta 6 plantillas.",
  Privacy: "Privacidad",
  Terms: "Condiciones",
  Cookies: "Cookies",
  Legal: "Aviso legal",

  // Gallery
  "Template Gallery": "Galería de plantillas",
  "Browse professionally designed email templates. Clone any to get started.":
    "Explora plantillas de email con diseño profesional. Usa cualquiera para empezar.",
  'No templates found for "{query}".': "No hay plantillas para «{query}».",
  "No templates found.": "No hay plantillas.",
  "Previous page": "Página anterior",
  "Page {page}": "Página {page}",
  "Next page": "Página siguiente",
  "Showing {from}–{to} of {total} templates": "Mostrando {from}–{to} de {total} plantillas",
  "Search templates": "Buscar plantillas",
  "Search templates...": "Buscar plantillas...",
  "{name} template": "Plantilla {name}",
  Category: "Categoría",
  Tags: "Etiquetas",
  Responsive: "Adaptable",
  Yes: "Sí",
  "View code on GitHub": "Ver el código en GitHub",
  "Preview width": "Ancho de la vista previa",
  Desktop: "Escritorio",
  Mobile: "Móvil",
  "Something went wrong. Reload the page and try again.": "Algo ha fallado. Recarga la página y vuelve a intentarlo.",
  "Cloning...": "Copiando...",
  "Use this template": "Usar esta plantilla",
  "Filter by category": "Filtrar por categoría",
  All: "Todas",
  Transactional: "Transaccional",
  Marketing: "Marketing",
  Notification: "Notificación",

  // Sign-in
  "That sign-in link has expired or was already used. Ask for a new one.":
    "Ese enlace para iniciar sesión ha caducado o ya se ha usado. Pide uno nuevo.",
  "This email is already linked to another sign-in method. Use the one you used before.":
    "Este email ya está vinculado a otro método de inicio de sesión. Usa el que utilizaste antes.",
  "Access was denied. Try again or use another sign-in method.":
    "Se ha denegado el acceso. Vuelve a intentarlo o usa otro método de inicio de sesión.",
  "Something went wrong while signing in. Please try again in a few minutes.":
    "Algo ha fallado al iniciar sesión. Vuelve a intentarlo dentro de unos minutos.",
  "By signing in you accept the {terms} and the {privacy}.": "Al iniciar sesión aceptas las {terms} y la {privacy}.",
  "Sign in to your account": "Inicia sesión en tu cuenta",
  "Privacy Policy": "Política de privacidad",
  "We couldn't send the sign-in link. If you asked for several links in a row, wait a few minutes and try again.":
    "No hemos podido enviar el enlace para iniciar sesión. Si has pedido varios enlaces seguidos, espera unos minutos y vuelve a intentarlo.",
  "Continue with {provider}": "Continuar con {provider}",
  or: "o",
  "Check your email: we sent a sign-in link to {email}.": "Revisa tu correo: hemos enviado un enlace para iniciar sesión a {email}.",
  "It may take a minute. Check your spam folder if you don't see it.":
    "Puede tardar un minuto. Si no lo ves, revisa la carpeta de spam.",
  "Use a different email": "Usar otro email",
  "Email address": "Dirección de email",
  "Send magic link": "Enviar enlace mágico",
  "We'll email you a link to sign in. No password needed.":
    "Te enviaremos por email un enlace para iniciar sesión. Sin contraseñas.",
  "Dev login (skip email)": "Acceso de desarrollo (sin email)",
  "Development only: signs in instantly with the email above (or {email})":
    "Solo en desarrollo: inicia sesión al instante con el email de arriba (o {email})",
  "Check your email": "Revisa tu correo",
  "We sent you a sign-in link. Click the link in your email to continue.":
    "Te hemos enviado un enlace para iniciar sesión. Haz clic en el enlace del email para continuar.",
  "Nothing arrived? Check your spam folder or {link}.": "¿No te ha llegado nada? Revisa la carpeta de spam o {link}.",
  "try again": "vuelve a intentarlo",

  // About
  "About MailCraft": "Acerca de MailCraft",
  "The free email template builder you'll love.": "El creador gratuito de plantillas de email que te va a encantar.",
  "What is MailCraft?": "¿Qué es MailCraft?",
  "MailCraft is a free, open source platform for creating professional email templates with a visual drag & drop editor. It features 30 block types, a brand kit system, 27 ready-to-use templates, and exports production-ready HTML compatible with any email service provider.":
    "MailCraft es una plataforma gratuita y de código abierto para crear plantillas de email profesionales con un editor visual de arrastrar y soltar. Incluye 30 tipos de bloque, un sistema de kit de marca y 27 plantillas listas para usar, y exporta HTML listo para producción compatible con cualquier proveedor de envío de email.",
  "Key Features": "Funciones principales",
  "30 block types with drag & drop": "30 tipos de bloque con arrastrar y soltar",
  "Colors, fonts, logos — one click": "Colores, fuentes, logotipos: con un clic",
  "27+ pro templates to clone": "Más de 27 plantillas profesionales para usar",
  "Production JSX under the hood": "JSX de producción por dentro",
  "Code Views": "Vistas de código",
  "JSX, HTML, plain text preview": "Vista previa en JSX, HTML y texto sin formato",
  "Export & Test": "Exporta y prueba",
  "Download HTML or send test emails": "Descarga el HTML o envía emails de prueba",
  "Built With": "Hecho con",
  "Who We Are": "Quiénes somos",
  "MailCraft is built and operated by {company}, a software company based in Spain. We build tools that make the web more accessible and beautiful for everyone.":
    "MailCraft lo desarrolla y gestiona {company}, una empresa de software con sede en España. Creamos herramientas que hacen la web más accesible y bonita para todo el mundo.",
  Spain: "España",
  "Contact us": "Contacto",
  "open source on GitHub": "código abierto en GitHub",
  "Made with ❤️ from Madrid & Herencia (Ciudad Real)": "Hecho con ❤️ desde Madrid y Herencia (Ciudad Real)",

  // Footer credits
  "Created by {author} — Made with ❤️ from Madrid & Herencia (Ciudad Real), Spain":
    "Creado por {author} — Hecho con ❤️ desde Madrid y Herencia (Ciudad Real), España",
  "open source under the AGPL-3.0": "código abierto con licencia AGPL-3.0",
  "Source code on GitHub": "Código fuente en GitHub",

  // Legal pages
  "Legal Notice": "Aviso legal",
  "Terms of Service": "Condiciones de uso",
  "Cookie Policy": "Política de cookies",
  "Back to home": "Volver al inicio",
  "Last updated: {date}": "Última actualización: {date}",
  "Template.": "Plantilla.",
  "This page is a generic template shipped with MailCraft. The operator of this instance must fill in their details with the {vars} environment variables and have the text reviewed for their jurisdiction before using it in production.":
    "Esta página es una plantilla genérica incluida en MailCraft. Quien gestione esta instancia debe completar sus datos con las variables de entorno {vars} y revisar el texto según su jurisdicción antes de usarlo en producción.",
  "Other legal pages": "Otras páginas legales",
  "[Operator name]": "[Nombre del titular]",
  "[Registered address]": "[Domicilio social]",
  "[contact email]": "[email de contacto]",
  "[country or courts of jurisdiction]": "[país o tribunales competentes]",
  "Hosting and database provider": "Proveedor de alojamiento y base de datos",
  "running the application and storing account data and templates":
    "ejecutar la aplicación y almacenar los datos de las cuentas y las plantillas",
  "Email delivery provider (SMTP)": "Proveedor de envío de email (SMTP)",
  "sending sign-in links and test emails": "enviar los enlaces de inicio de sesión y los emails de prueba",
  "optional sign-in with a Google account": "inicio de sesión opcional con una cuenta de Google",
  "optional sign-in with a GitHub account": "inicio de sesión opcional con una cuenta de GitHub",
  "aggregated, cookieless usage statistics": "estadísticas de uso agregadas y sin cookies",
  "December 2026": "diciembre de 2026",
};

export default messages;
