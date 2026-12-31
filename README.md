# Save the Date · XV años de Majo Victoria Villegas

Invitación web de dos pantallas, formato vertical 9:16, en HTML, CSS y JavaScript sin dependencias ni compilación. Se sube a cualquier hosting estático: Vercel, GitHub Pages, Netlify o un servidor propio.

## Contenido

```
index.html                     las dos pantallas y los metadatos para compartir
styles.css                     todo el diseño: azules, tipografía serif, script y plata
app.js                         cambio de pantalla, música, control de pausa y archivo .ics
assets/                        foto de Majo, bolas, ciudad, icono y tarjeta de compartir
fonts/                         Cormorant Garamond, Jost y Pinyon Script, autoalojadas
audio/majo-xv-desde-0m54.mp3   pista recortada: empieza en lo que era 0:54 del original
calendario.ics                 respaldo del calendario, si el navegador bloquea la descarga
```

No hay build ni dependencias: `index.html` abre directamente con doble clic (el audio y las fuentes necesitan servidor local o hosting, porque los navegadores bloquean archivos locales en algunos casos).

## Subirlo a GitHub

Desde la carpeta del proyecto:

```bash
git init
git add -A
git commit -m "Invitación XV Majo Victoria Villegas"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main
```

Si el repositorio lo creas desde la web de GitHub, el último paso es el mismo con la URL que te da GitHub.

## Publicarlo en Vercel

1. Entra a vercel.com y elige **Add New → Project**.
2. Selecciona el repositorio que acabas de subir.
3. En la configuración del proyecto:
   - **Framework Preset:** `Other`
   - **Build Command:** vacío
   - **Output Directory:** vacío (o `.`)
   - **Install Command:** vacío
4. Pulsa **Deploy**. En unos segundos tendrás una URL `tu-proyecto.vercel.app`.

También funciona sin GitHub, desde la terminal:

```bash
npm i -g vercel
vercel --prod
```

Para GitHub Pages: sube el repositorio, entra a **Settings → Pages**, elige la rama `main` y la carpeta raíz `/`. La URL será `tu-usuario.github.io/TU-REPO`.

## Dos detalles antes de compartirla

1. **La imagen de WhatsApp.** En `index.html`, la etiqueta `og:image` apunta a `/assets/og.jpg`, que es una ruta relativa. WhatsApp necesita una URL absoluta. Cuando tengas el dominio, cámbiala por algo como `https://tudominio.com/assets/og.jpg`.
2. **El nombre del archivo de audio.** Si algún día reemplazas la canción, cambia también la ruta en el `<audio>` de `index.html` (o el nombre del archivo): usar un nombre nuevo evita que los navegadores sirvan la versión vieja en caché.

## Comportamiento

- **Entrar** arranca la música y abre la segunda pantalla con el barrido.
- La música sigue sonando al pasar entre pantallas; el control redondo abajo a la derecha pausa y reanuda.
- La pista se repite sola al terminar, con fundido de entrada y salida.
- **Agregar a mi calendario** descarga un `.ics` de día completo, 25 de junio de 2027, Zapopan, Jalisco.
- Todo respeta `prefers-reduced-motion`: si el teléfono tiene reducido el movimiento, las animaciones se apagan.

## Tipografía y paleta

- Display: Cormorant Garamond · Sans: Jost · Script: Pinyon Script (todas incluidas en `fonts/`).
- Azul noche `#08152E`, azul profundo `#01091B`, crema `#F4EBDC`, plata `#C6CEDA`, hielo `#80C5FF`.
