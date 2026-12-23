# LuminaLab Anuncios — Sitio web oficial

Sitio web estático con estética oscura y luces neón para **LuminaLab Anuncios** (fabricación, instalación y mantenimiento de anuncios luminosos en Guadalajara y toda la ZMG), listo para publicarse en **GitHub Pages**.

## Características

- Diseño original oscuro (`#0a0a0f` / `#12121a`) con efectos de brillo neón en cian, ámbar y magenta, tipografías **Space Grotesk** e **Inter**, y animación sutil de parpadeo.
- Sin dependencias de build ni Node.js (HTML, CSS y JS puros; iconos SVG inline).
- Galería de proyectos con filtros interactivos (`Todos`, `Letras 3D`, `Neón Flex`, `Cajas de Luz`).
- Tarjetas de servicio que precargan el tipo de anuncio en el cotizador.
- Calculadora en tiempo real en MXN con envío directo por **WhatsApp** (`33 1386 1659`) o **correo electrónico** (`christian.nanotec@gmail.com`).
- Botón flotante de WhatsApp y pie de página completo con contacto directo y horarios.

## Estructura del proyecto

```text
├── index.html          # Página principal
├── styles.css          # Estilos oscuros neón y diseño responsivo
├── app.js              # Menú móvil, filtros de galería y cotizador
├── icons/
│   └── icon.svg        # Favicon e icono neón
├── .nojekyll           # Evita procesamiento innecesario en GitHub Pages
├── .gitignore
└── README.md
```

## Cómo subirlo a un nuevo repositorio de GitHub y publicarlo

1. Crea un nuevo repositorio público en GitHub (por ejemplo `luminalab-anuncios`), sin README ni `.gitignore`.
2. Desde esta carpeta, ejecuta:

```bash
git init
git add index.html styles.css app.js icons .nojekyll .gitignore README.md
git commit -m "Sitio web LuminaLab Anuncios"
git branch -M main
git remote add origin https://github.com/chr0686/luminalab-anuncios.git
git push -u origin main
```

3. En GitHub, ve a **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `(root)`
   - Haz clic en **Save**.

## Contacto configurado

- **WhatsApp / Teléfono:** 33 1386 1659 (`+52 33 1386 1659`)
- **Correo:** christian.nanotec@gmail.com
