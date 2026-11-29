# ITZUMI DESIGN STUDIO — instructivo de publicación
Proyecto estático (HTML + JS), sin servidor propio. Three.js y jsPDF se cargan desde CDN.

## GitHub Pages
1. Crea un repositorio y sube todo el contenido de esta carpeta (index.html en la raíz).
2. Settings → Pages → Branch `main` / carpeta `/ (root)` → Save.
3. Tu enlace: `https://TU-USUARIO.github.io/NOMBRE-REPO/`

## Netlify
Entra a app.netlify.com/drop y arrastra la carpeta completa. Recibes un enlace al instante.

## Vercel
`npx vercel` dentro de la carpeta (o importa el repositorio). Framework: Other, sin build.

## Probar en tu computador
No abras index.html con doble clic (el navegador bloquea la lectura de los logos). Usa:
`python -m http.server 8000` y abre http://localhost:8000

## Estructura
index.html · app.js (editor, 3D, exportación) · assets.js (vectores) · assets/ (logos originales) · assets/svg/ (SVG sueltos)
