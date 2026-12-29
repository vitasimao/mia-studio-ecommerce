# Mía Studio — E-Commerce & Editorial Gallery

[Español](#-español) | [English](#-english)

🔗 **Live Demo / Demo en vivo:** [vitasimao.github.io/mia-studio-ecommerce](https://vitasimao.github.io/mia-studio-ecommerce/)

---

## 🇪🇸 Español

**Mía Studio** es una galería digital y plataforma e-commerce de estética editorial y minimalista, diseñada para exhibir y comercializar obras de arte únicas: mosaicos, cerámicas y esculturas de líneas orgánicas y paleta monocromática.

### 🎯 Concepto y Autonomía para la Artista
El proyecto está concebido para que **la propia artista tenga control total sobre su sitio web sin depender de código ni soporte técnico**. Gracias a la integración con un *Headless CMS* (**Sanity**), puede ingresar, editar o retirar cada obra de forma personal e intuitiva, gestionando en tiempo real sus fotografías, títulos, descripciones, técnicas, dimensiones y disponibilidad.

### ✨ Características Principales
- **Administración autogestionable (Sanity CMS):** Panel intuitivo para que la artista cargue y actualice su catálogo, imágenes optimizadas y detalles de cada pieza.
- **Experiencia de selección (SelectionDrawer):** Interfaz UX/UI pensada para explorar la colección y preseleccionar obras de manera fluida y sin fricciones.
- **Diseño 100% responsivo:** Adaptado con precisión para dispositivos móviles, tablets y escritorio, manteniendo la jerarquía tipográfica y el espacio negativo editorial.
- **Estética editorial monocromática:** Enfoque visual limpio donde la obra es la protagonista absoluta.
- **Enrutamiento SPA compatible con GitHub Pages:** Implementado con Vue Router en modo Hash (`createWebHashHistory`) para evitar errores 404 al navegar o recargar rutas.
- **Despliegue continuo (CI/CD):** Compilación y publicación automatizada en GitHub Pages mediante **GitHub Actions** en cada `push` a la rama `main`.

### 🛠️ Stack Tecnológico
- **Frontend:** Vue 3, Vite, Tailwind CSS
- **CMS Headless:** Sanity (`@sanity/client`, `@sanity/image-url`)
- **Infraestructura y Despliegue:** GitHub Actions & GitHub Pages

## 🇺🇸 English

**Mía Studio** is a minimalist editorial digital gallery and e-commerce platform designed to showcase and sell unique artworks: mosaics, ceramics, and sculptures featuring organic lines and a monochromatic palette.

### 🎯 Concept & Artist Autonomy
This project is built so that the artist has full control over her own website without relying on code or technical support. Powered by a Headless CMS (Sanity), she can personally add, edit, or remove each artwork in real time—managing photos, titles, descriptions, techniques, dimensions, and availability with ease.

### ✨ Key Features
- Self-managed catalog (Sanity CMS): An intuitive dashboard allowing the artist to upload and update artworks, optimized imagery, and piece details independently.
- Curated selection experience (SelectionDrawer): A smooth UX/UI workflow designed for browsing the collection and pre-selecting pieces seamlessly.
- Fully responsive design: Carefully adapted for mobile, tablet, and desktop screens while preserving editorial typography and whitespace.
- Monochromatic editorial aesthetic: A clean visual approach that keeps the focus entirely on the artwork.
- GitHub Pages-compatible SPA routing: Configured with Vue Router hash mode (createWebHashHistory) to prevent 404 errors on navigation or page reloads.
- Continuous deployment (CI/CD): Automated build and deployment to GitHub Pages via GitHub Actions on every push to the main branch.

### 🛠️ Tech Stack

- Frontend: Vue 3, Vite, Tailwind CSS
- Headless CMS: Sanity (@sanity/client, @sanity/image-url)
- Infrastructure & Deployment: GitHub Actions & GitHub Pages
