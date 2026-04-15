# Portafolio Profesional - Cristian Virula

Portafolio web profesional desarrollado con React, Tailwind CSS y Framer Motion.

## Tecnologías

- React + Vite
- Tailwind CSS
- Framer Motion
- TypeScript

## Estructura de carpetas

```bash
portafolio-weeb/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ About.tsx
│  │  ├─ Contact.tsx
│  │  ├─ Footer.tsx
│  │  ├─ Hero.tsx
│  │  ├─ Navbar.tsx
│  │  ├─ Projects.tsx
│  │  └─ TechStack.tsx
│  ├─ App.tsx
│  ├─ index.css
│  └─ main.tsx
├─ index.html
├─ tailwind.config.js
├─ postcss.config.js
└─ vite.config.ts
```

## Ejecutar el proyecto

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en modo desarrollo:

```bash
npm run dev
```

3. Compilar para producción:

```bash
npm run build
```

4. Previsualizar build:

```bash
npm run preview
```

## Despliegue rápido en Netlify

1. Sube el proyecto a GitHub.
2. Entra a [Netlify](https://www.netlify.com/) y selecciona **Add new site** > **Import an existing project**.
3. Conecta el repositorio.
4. Configura:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Haz clic en **Deploy site**.

Con eso tu portafolio quedará publicado con URL pública y despliegue automático en cada push.
