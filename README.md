# DivePro - Smart Diving Computer

<div align="center">
  <img src="/public/placeholder-logo.svg" alt="DivePro Logo" width="200" height="200">
  
  **Dive Smarter. Sea Better. Stay Safer.**
  
  [![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/enisenisnisis-projects/v0-dive-computer-website)
  [![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.13-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
</div>

## 🌊 Overview

DivePro is a cutting-edge smart diving computer that revolutionizes underwater exploration. Your vitals, dive data, and insights are seamlessly projected without breaking your flow - always visible, never in your way.

This project showcases the DivePro smart diving mask through an interactive web experience featuring 3D visualization, detailed product information, and mobile app integration.

## ✨ Features

### 🎯 Core Product Features
- **Advanced Algorithms** - Proprietary decompression algorithms ensure safe ascent profiles for every dive
- **Wireless Connectivity** - Seamlessly sync dive data with mobile app and cloud platform
- **Extended Battery Life** - Up to 50 hours of continuous diving with advanced power management
- **Professional Grade** - Built to withstand extreme conditions and trusted by dive professionals worldwide

### 🌐 Web Experience
- **Interactive 3D Model** - Explore the DivePro mask with Babylon.js-powered 3D visualization
- **Responsive Design** - Beautiful, modern UI that works on all devices
- **Real-time Camera Controls** - Pan, zoom, and rotate the 3D model with intuitive controls
- **Mobile App Showcase** - Dedicated section highlighting companion mobile app features

### 📱 Mobile Integration
- **Automatic Dive Log Synchronization**
- **Advanced Dive Analytics and Insights**
- **Community Features** - Share experiences with the dive community
- **Cross-platform Support** - Available for iOS and Android

## 🛠️ Tech Stack

### Frontend
- **Next.js 15.5.4** - React framework with App Router
- **TypeScript 5.9.2** - Type-safe development
- **Tailwind CSS 4.1.13** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons

### 3D Graphics
- **Babylon.js 8.28.2** - 3D engine for web
- **OBJ Loader** - 3D model loading and rendering

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Vercel Analytics** - Performance monitoring

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/for-dive-pro.git
   cd for-dive-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
for-dive-pro/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── DiveproMaskCanvas.tsx  # 3D model viewer
│   ├── hero-section.tsx  # Hero section
│   ├── features-section.tsx   # Product features
│   ├── mobile-app-section.tsx # Mobile app showcase
│   └── ...               # Other sections
├── lib/                   # Utility functions
├── public/               # Static assets
│   ├── models/          # 3D model files
│   └── images/          # Image assets
└── styles/              # Additional styles
```

## 🎮 3D Model Controls

The interactive 3D model supports the following controls:
- **Left Drag** - Rotate the model
- **Right Drag** - Pan the camera
- **Scroll** - Zoom in/out

Camera data is displayed in real-time and can be copied for development purposes.

## 🎨 Design System

The project uses a modern design system built on:
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **Custom CSS variables** for theming
- **Responsive design** principles

## 📱 Mobile App

The DivePro mobile app provides:
- Dive log management
- Real-time analytics
- Community features
- Cross-platform availability

## 🚀 Deployment

The project is deployed on Vercel and automatically syncs with v0.app deployments.

**Live Demo:** [https://vercel.com/enisenisnisis-projects/v0-dive-computer-website](https://vercel.com/enisenisnisis-projects/v0-dive-computer-website)

## 🤝 Contributing

We welcome contributions! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌊 About DivePro

DivePro represents the future of diving technology, combining cutting-edge hardware with intuitive software to create the ultimate diving experience. Whether you're a recreational diver or a professional, DivePro ensures you dive smarter, safer, and with complete confidence.

---

<div align="center">
  <p>Built with ❤️ for the diving community</p>
  <p>
    <a href="https://v0.app/chat/projects/xHJeN0TTRMA">Continue building on v0.app</a>
  </p>
</div>

---

## Author & maintainer

**Enis Gjini** — Full-Stack Engineer & founder of [ANEN Builds](https://anenbuilds.com)  
Kosovo · Available worldwide

I build software for products that don't fit into templates — real-time 3D configurators, custom commerce platforms, business software and AI-powered tools — from the first interface to the infrastructure behind it.

**DivePro — Smart Dive Computer Website** is part of my project portfolio. It is built with Next.js, React, Tailwind, TypeScript. See [AUTHOR.md](AUTHOR.md) for my full profile.

[GitHub](https://github.com/enisgjinii) · [Portfolio](https://enis-gjini.framer.website/) · [ANEN Builds](https://anenbuilds.com) · [LinkedIn](https://linkedin.com/in/enisgjinii) · [hello@enis.dev](mailto:hello@enis.dev)
