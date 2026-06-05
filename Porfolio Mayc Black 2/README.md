# Maycol Garcia — Portfolio

Sitio web personal construido en **React 18 + Tailwind CSS** como aplicación de página única (SPA) estática.  
Desplegable directamente en **Netlify** o **Vercel** sin ningún paso de compilación.

---

## 🗂 Estructura del proyecto

```
/
├── index.html               ← Entrada principal
├── main.jsx                 ← App root (React)
├── styles.css               ← Variables CSS + clases personalizadas
├── components/
│   ├── icons.jsx            ← SVG icons
│   ├── utils.jsx            ← Scroll helpers + event bus
│   ├── LoadingScreen.jsx
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Timeline.jsx
│   ├── Cases.jsx            ← Bento grid de casos principales
│   ├── CaseModal.jsx        ← Modal detalle de casos
│   ├── Showcase.jsx         ← Galería horizontal "Casos de estudio"
│   ├── StudyArticle.jsx     ← Artículo a fondo de cada proyecto
│   ├── About.jsx
│   ├── Process.jsx
│   ├── Services.jsx
│   ├── Stats.jsx
│   ├── Blog.jsx
│   ├── BlogModal.jsx
│   ├── FAQ.jsx
│   ├── FooterX.jsx
│   └── WhatsApp.jsx
├── assets/
│   └── yo-portafolio.jpg
├── uploads/                 ← Imágenes de proyectos
│   ├── Mockup_Landing_PC 1.png
│   ├── Rectangle 5.png
│   ├── Rectangle 5-1.png
│   ├── Rectangle 5-2.png
│   ├── Rectangle 5-3.png
│   ├── Rectangle 5-5.png
│   ├── trident-hero.png
│   ├── trident-form.png
│   ├── trident-code.png
│   ├── trident-reward.png
│   ├── App MR.png
│   ├── Mocks app MR.png
│   ├── Mocks App Ref.png
│   ├── Partido.png
│   ├── Login MR.png
│   ├── journeys MR.png
│   ├── Dashboard MR.png
│   ├── Mocks Del campo.png
│   ├── Mocks 2 DC.png
│   ├── Home (6) 1.png
│   ├── Compra 1.png
│   ├── Compra (1) 1.png
│   ├── image 7.png
│   ├── BMI antes.png
│   ├── Frame 236.png
│   └── Home 1.png
├── vercel.json              ← Config deploy Vercel
├── netlify.toml             ← Config deploy Netlify
└── README.md
```

---

## 🚀 Deploy en Netlify (más fácil)

### Opción A — Drag & Drop (sin cuenta GitHub)
1. Ve a **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Arrastra y suelta **toda esta carpeta** en la página
3. Netlify genera una URL pública en segundos ✅

### Opción B — Desde GitHub
1. Sube esta carpeta a un repositorio GitHub
2. En Netlify → **Add new site → Import from Git**
3. Selecciona el repo
4. Configura:
   - **Build command:** *(dejar vacío)*
   - **Publish directory:** `.`
5. Click **Deploy site** ✅

---

## 🚀 Deploy en Vercel

### Opción A — CLI
```bash
# Instala la CLI (una sola vez)
npm i -g vercel

# Desde la carpeta del proyecto:
vercel --prod
```
Responde las preguntas:
- Set up and deploy? **Y**
- Which scope? *(tu cuenta)*
- Link to existing project? **N**
- Project name? *(ej. maycol-portfolio)*
- In which directory is your code located? **.**
- Want to modify settings? **N**

### Opción B — Dashboard Vercel
1. Sube la carpeta a GitHub
2. Ve a **[vercel.com/new](https://vercel.com/new)** → Import
3. En **Framework Preset** selecciona **Other**
4. **Build Command:** *(dejar vacío)*
5. **Output Directory:** `.`
6. Click **Deploy** ✅

---

## 💻 Desarrollo local

No requiere Node.js ni compilación. Dos opciones:

### Con VS Code
Instala la extensión **Live Server** → clic derecho en `index.html` → *Open with Live Server*

### Con Node.js (servidor local rápido)
```bash
npx serve .
# Abre http://localhost:3000
```

### Con Python
```bash
python -m http.server 8080
# Abre http://localhost:8080
```

> ⚠️ No abrir `index.html` directamente en el navegador (file://) — los scripts JSX no cargan correctamente. Siempre usar un servidor local.

---

## 🛠 Stack técnico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18.3.1 | UI framework |
| ReactDOM | 18.3.1 | Rendering |
| Babel Standalone | 7.29.0 | Transpilación JSX en browser |
| Tailwind CSS | Play CDN | Utility classes |
| GSAP | 3.12.5 | Animaciones avanzadas |
| Framer Motion | 11.11.17 | Transiciones |
| HLS.js | 1.5.13 | Soporte video HLS |
| Google Fonts | — | Instrument Serif, Inter, JetBrains Mono |

---

## 📝 Agregar contenido a nuevos casos de estudio

Abre `components/StudyArticle.jsx` y agrega una nueva entrada en el objeto `STUDY_DATA`:

```jsx
"nuevo-slug": {
  layout: "simple",          // "simple" | "tabbed" | "gallery"
  crumb: "Nombre corto",
  name: "Nombre proyecto",
  role: "UX/UI Designer",
  accent: "from-blue-600/20",
  badge: "NP",
  objetivo: "Texto del objetivo...",
  blocks: [
    { type: "image", src: "uploads/mi-imagen.png", alt: "descripción" },
    { type: "reto",  body: "Texto del reto..." },
    { type: "result", body: "Texto del resultado..." },
  ]
}
```

Luego agrega la card en `components/Showcase.jsx` dentro del array `projects`.

---

## 📧 Contacto / autor

**Maycol Garcia** — AI UX Architect  
Bogotá, Colombia
