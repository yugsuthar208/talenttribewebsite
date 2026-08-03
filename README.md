<div align="center">

  <img src="assets/banner.png" alt="TalentTribe Website Banner" width="100%" />

  # 🚀 TalentTribe — Next-Gen Interactive Web Platform

  **A high-performance, visually immersive web application built with Next.js 16, React 19, Three.js 3D graphics, GSAP scroll-driven animations, and Tailwind CSS v4.**

  [![Next.js](https://img.shields.io/badge/Next.js-16.2-000000.svg?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.2-61DAFB.svg?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![Three.js](https://img.shields.io/badge/Three.js-WebGL-black.svg?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
  [![GSAP](https://img.shields.io/badge/GSAP-Animation-88CE02.svg?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## ✨ Features & Visual Experience

- **🎨 3D WebGL Canvas**: Powered by `@react-three/fiber` and `@react-three/drei` for real-time 3D interactive graphics.
- **📜 GSAP Scroll Animations**: Choreographed motion design utilizing GSAP, `@gsap/react`, and `split-type` text splitting.
- **⚡ Next.js 16 App Router**: Ultra-fast SSR/SSG rendering with React 19 concurrent features.
- **💎 Bespoke Dark UI**: Tailwind CSS v4 modern layout engine paired with `@phosphor-icons/react` iconography.
- **📱 Fully Responsive**: Fluid typography, responsive bento grids, and mobile-optimized WebGL viewports.

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client["User Browser"] --> NextServer["Next.js 16 App Router"]
    
    subgraph Frontend Engine
        NextServer --> React19["React 19 Server/Client Components"]
        React19 --> ThreeCanvas["Three.js WebGL Canvas (@react-three/fiber)"]
        React19 --> GSAPController["GSAP Animation Engine (@gsap/react)"]
        React19 --> TailwindStyles["Tailwind CSS v4 Styling Layer"]
    end

    ThreeCanvas --> WebGLRender["Interactive 3D Graphics Render"]
    GSAPController --> ScrollTriggers["Text Splitting & Scroll Animations"]
```

---

## 📂 Project Directory Structure

```
talenttribewebsite/
├── assets/
│   └── banner.png       # Visual header banner
├── public/              # Static assets, icons, and textures
├── src/
│   ├── app/             # Next.js App Router pages and layouts
│   ├── components/      # Reusable React components & 3D canvases
│   └── styles/          # Tailwind CSS global styles
├── eslint.config.mjs    # Linting configuration
├── next.config.ts       # Next.js compiler settings
├── postcss.config.mjs   # PostCSS plugin settings
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies & scripts
└── README.md            # Repository documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm** or **pnpm** or **yarn**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yugsuthar208/talenttribewebsite.git
   cd talenttribewebsite
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the live application.

---

## 📦 Tech Stack Summary

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **UI Library** | React 19.2 |
| **3D Rendering** | Three.js, React Three Fiber, React Three Drei |
| **Animations** | GSAP, @gsap/react, Split-Type |
| **Styling** | Tailwind CSS v4, PostCSS, clsx, tailwind-merge |
| **Icons** | Phosphor Icons React |
| **Language** | TypeScript 5 |

---

## 📄 License

This project is open-source under the MIT License.
