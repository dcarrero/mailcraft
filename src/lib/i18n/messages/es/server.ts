// Messages produced on the server: action errors, validation, renderer, emails
const messages: Record<string, string> = {
  // Session and access
  "You must be signed in": "Tienes que iniciar sesión",
  Unauthorized: "No autorizado",
  "Not found": "No encontrado",
  "Template not found": "Plantilla no encontrada",

  // Templates
  "Saving too often. Please wait a moment.": "Estás guardando demasiado seguido. Espera un momento.",
  "Too many templates that are too complex to render. Try again later.":
    "Demasiadas plantillas son demasiado complejas para generarlas. Inténtalo más tarde.",
  "Invalid template document": "Documento de plantilla no válido",
  "Invalid template document: {details}": "Documento de plantilla no válido: {details}",
  'A template named "{name}" already exists': "Ya existe una plantilla llamada «{name}»",
  "Your plan allows up to {limit} templates. Delete one to create another.":
    "Tu plan permite hasta {limit} plantillas. Elimina una para crear otra.",

  // Brand kits and profile
  "You can have up to {max} brand kits": "Puedes tener hasta {max} kits de marca",
  "Name cannot be empty": "El nombre no puede estar vacío",

  // Validation
  "Invalid input": "Datos no válidos",
  "Name is required": "El nombre es obligatorio",
  "Name is too long (max 100 characters)": "El nombre es demasiado largo (máximo 100 caracteres)",
  "Invalid color (use #RRGGBB)": "Color no válido (usa #RRGGBB)",
  "Must be an http(s) URL": "Debe ser una URL http(s)",
  "Too long (max {limit} characters)": "Demasiado largo (máximo {limit} caracteres)",
  "Number out of range": "Número fuera de rango",
  "Value is nested too deeply": "El valor tiene demasiados niveles anidados",
  "Too many items (max 100)": "Demasiados elementos (máximo 100)",
  "Too many properties": "Demasiadas propiedades",
  "Invalid value": "Valor no válido",
  "Document is too large (max 500 KB)": "El documento es demasiado grande (máximo 500 KB)",

  // Export and test emails
  "Failed to compile template": "No se ha podido compilar la plantilla",
  "Too many exports. Please wait a minute.": "Demasiadas exportaciones. Espera un minuto.",
  "Compile error: {details}": "Error de compilación: {details}",
  "No HTML content available. Edit the template first.":
    "No hay contenido HTML. Edita primero la plantilla.",
  "No HTML content. Edit the template first.": "No hay contenido HTML. Edita primero la plantilla.",
  "Your account has no valid email address": "Tu cuenta no tiene un email válido",
  "Too many test emails. Please wait a minute.": "Demasiados emails de prueba. Espera un minuto.",
  "Daily limit of {max} test emails reached": "Has alcanzado el límite diario de {max} emails de prueba",
  "Test emails are temporarily unavailable. Please try again tomorrow.":
    "Los emails de prueba no están disponibles por ahora. Inténtalo de nuevo mañana.",
  "[Test] {name}": "[Prueba] {name}",
  "Failed to send the test email. Please try again later.":
    "No se ha podido enviar el email de prueba. Inténtalo más tarde.",

  // Preview (compile API)
  "Too many requests": "Demasiadas solicitudes",
  "Payload too large": "Contenido demasiado grande",
  "Invalid JSON": "JSON no válido",
  "Compilation failed": "Error al compilar",

  // Renderer
  "Invalid document: {details}": "Documento no válido: {details}",
  "Invalid document blocks": "Los bloques del documento no son válidos",
  "No template source provided": "No se ha recibido el código de la plantilla",
  "Template source is too large": "El código de la plantilla es demasiado grande",
  "Invalid template syntax: {details}": "Sintaxis de plantilla no válida: {details}",
  "Template did not produce an element": "La plantilla no ha generado ningún elemento",
  "Template is too complex to render": "La plantilla es demasiado compleja para generarla",
  "Template could not be rendered": "No se ha podido generar la plantilla",
  "Rendered email is too large (max 2 MB)": "El email generado es demasiado grande (máximo 2 MB)",
  "Only static templates are supported (no logic, variables or function calls)":
    "Solo se admiten plantillas estáticas (sin lógica, variables ni llamadas a funciones)",
  "Template has no JSX to render": "La plantilla no tiene JSX que generar",
  "Template is nested too deeply": "La plantilla tiene demasiados niveles anidados",
  "Template has too many elements": "La plantilla tiene demasiados elementos",
  "Unsupported element name": "Nombre de elemento no admitido",
  "Element <{name}> is not allowed": "El elemento <{name}> no está permitido",
  "Spread and namespaced attributes are not allowed":
    "No se permiten atributos con spread ni con espacio de nombres",
  'Attribute "{name}" is not allowed': "El atributo «{name}» no está permitido",
  'Unsupported value for "{name}"': "Valor no admitido para «{name}»",
  "Invalid raw HTML block": "Bloque de HTML no válido",
  'Attribute "as" must be a heading tag': "El atributo «as» debe ser una etiqueta de título",
  "Invalid font value": "Valor de fuente no válido",
  "Raw HTML blocks cannot have children": "Los bloques de HTML no pueden tener elementos hijos",
  "Objects are not valid as children": "Los objetos no son válidos como hijos",
  'Property "{name}" is not allowed': "La propiedad «{name}» no está permitida",

  // Sign-in email
  "Sign in to MailCraft": "Inicia sesión en MailCraft",
  "Click the button below to sign in to your account. This link expires in 24 hours.":
    "Pulsa el botón para iniciar sesión en tu cuenta. El enlace caduca en 24 horas.",
  "If you didn't request this, you can safely ignore this email.":
    "Si no lo has pedido tú, puedes ignorar este email sin problema.",
  "Build beautiful emails, visually.": "Crea emails bonitos de forma visual.",
};

export default messages;
