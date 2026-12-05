# Invitación de quince años de Daniela

Proyecto estático, adaptable a celulares y listo para publicar en Vercel.

## Vista previa local
Abre `index.html` en un navegador. Para una experiencia más fiel, puedes usar una extensión/servidor local, pero no es obligatorio.

## Publicar en Vercel
1. Crea un repositorio nuevo en GitHub.
2. Sube todos los archivos y la carpeta `assets`.
3. En Vercel elige **Add New → Project** y conecta ese repositorio.
4. Framework Preset: **Other**.
5. Build Command: déjalo vacío.
6. Output Directory: `.` (raíz del proyecto).
7. Pulsa **Deploy**.

Cada cambio que subas a la rama principal de GitHub se publicará automáticamente en Vercel.

## Personalizar fotografías
Copia las dos fotografías elegidas dentro de `assets` con estos nombres exactos:
- `daniela-1.jpg`
- `daniela-2.jpg`

Si tus fotos son PNG, cambia la extensión en `index.html` o conviértelas a JPG. Si aún no agregas fotos, se verá un diseño de reemplazo y no aparecerán imágenes rotas.

## Música
Por derechos de autor, el proyecto no incluye la grabación comercial de “Esto es amor”. Si la familia tiene un archivo MP3 autorizado para compartir, guárdalo como:
- `assets/esto-es-amor.mp3`

El botón de música ya está conectado a esa ruta. Los navegadores requieren que la persona pulse el botón para iniciar el audio.

## Datos del evento incluidos
- Quinceañera: Daniela
- Padres: Santos Contreras y Anyi Suárez
- Fecha: sábado 19 de diciembre de 2026
- Recepción: 7:00 p. m.
- Lugar: Davinci, Calle 1 #8-52, Villa del Rosario, Norte de Santander
- Confirmación: WhatsApp +57 310 314 9164
- Vestuario: elegante y bonito; azul reservado para la quinceañera
- Regalo: lluvia de sobres

## Cambiar datos
Edita el texto directamente en `index.html`. La fecha de la cuenta regresiva se actualiza en `script.js` (variable `eventDate`).
