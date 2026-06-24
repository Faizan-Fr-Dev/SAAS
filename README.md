# 🚀 FaiDev - Premium SaaS Landing Page & Subscription Template

[![React](https://img.shields.io/badge/React-19.1-blue?logo=react&logoColor=white&style=flat-square)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?logo=tailwindcss&logoColor=white&style=flat-square)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12.2-black?logo=framer&logoColor=white&style=flat-square)](https://motion.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v7.9-CA4245?logo=reactrouter&logoColor=white&style=flat-square)](https://reactrouter.com/)
[![Made by Faizan-Fr-Dev](https://img.shields.io/badge/Made%20by-Faizan--Fr--Dev-orange?style=flat-square)](https://github.com/Faizan-Fr-Dev)

**FaiDev** is a modern, high-converting SaaS landing page template and subscription management web application. Engineered using the latest frontend stack, it features immersive interactive micro-animations (such as interactive ripple backgrounds, cards with active hover effects, and responsive layout adapters) designed to provide an elite, premium user experience.

---

## ✨ Features & Architecture

*   🌌 **Interactive Hero (Background Ripple Effect):** An engaging, interactive ripple element (`BackgroundRippleEffectDemo`) that responds dynamically to user placement.
*   📱 **Smart Resizable Navbar:** A modern, floating navigation menu (`resizable-navbar`) that adapts perfectly from desktop screen space to mobile responsive grids, integrated with session state detection.
*   🛠️ **Responsive Grid Feature Section:** An interactive features layout (`FeaturesSectionDemo`) designed using Tailwind CSS grids and micro-interactions.
*   💳 **Dynamic Tiered Checkout:** Interactive pricing cards (`CardHoverEffectDemo`) integrated with React Router. Clicking checkout routes the user to a dedicated checkout form (`Checkout.jsx`) pre-configured with pricing details.
*   💬 **Animated Testimonials Carousel:** A deck-styled testimonial cycle (`AnimatedTestimonials`) that leverages spring-based physics for fluid transitions.
*   🔑 **Session Management & Authentication:** Fully client-side authentication engine (`Login.jsx`) storing user state in `localStorage` for responsive state updates in the UI.
*   📞 **Book a Call Flow:** Dedicated consulting calendar interface (`BookCall.jsx`) for seamless lead acquisition.
*   📄 **Legal Compliancy Pages:** Ready-made pages for [About Us](src/Pages/AboutUs.jsx), [Privacy Policy](src/Pages/PrivacyPolicy.jsx), [Terms of Service](src/Pages/TermsOfService.jsx), and [Refund Policy](src/Pages/RefundPolicy.jsx).

---

## 🛠️ Tech Stack

*   **Framework:** React 19 (Strict Mode)
*   **Build System:** Vite 7
*   **Styling:** Tailwind CSS v4 (compiled via `@tailwindcss/vite` plugin)
*   **Animations:** Motion (formerly Framer Motion)
*   **Routing:** React Router DOM v7
*   **Icons:** Tabler Icons (`@tabler/icons-react`) & React Icons (`react-icons`)
*   **Utilities:** `clsx` & `tailwind-merge` with the unified `cn` class merger helper

---

## 📂 Project Structure

```bash
SAAS-main/
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images, fonts, and icons
│   ├── components/         # Reusable interactive components
│   │   ├── resizable-navbar.jsx           # Base resizable navigation structure
│   │   ├── NavbarDemo.jsx                 # Navbar implementation & login hooks
│   │   ├── background-ripple-effect.jsx   # Interactive canvas-like background
│   │   ├── card-hover-effect.jsx          # Motion-powered hover grid utility
│   │   ├── AnimatedTestimonials.jsx       # Testimony card carousel
│   │   ├── ContactSection.jsx             # Fully styled contact form
│   │   └── Footer.jsx                     # Site footer
│   ├── Pages/              # Page components (Routes)
│   │   ├── AboutUs.jsx
│   │   ├── BookCall.jsx
│   │   ├── Checkout.jsx                   # Dynamic pricing checkouts
│   │   ├── Login.jsx                      # Authentication logic
│   │   ├── PrivacyPolicy.jsx
│   │   ├── RefundPolicy.jsx
│   │   └── TermsOfService.jsx
│   ├── lib/
│   │   └── utlis.js        # Helper utility (Tailwind merge / cn helper)
│   ├── App.css             # Main styling extensions
│   ├── App.jsx             # Core landing page assembly
│   ├── index.css           # Tailwind v4 import & variable registry
│   └── main.jsx            # Routing structure and entrypoint
├── eslint.config.js        # Linter rules configuration
├── package.json            # Package dependencies and scripts
└── vite.config.js          # Vite config with Tailwind CSS plugin
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) on your machine.

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    *Open the URL shown in your terminal (usually `http://localhost:5173`) to view the application.*

### Building for Production

To build optimized assets for production, run:
```bash
npm run build
```
This generates a production-ready `dist/` directory that can be deployed to static hosting platforms like Vercel, Netlify, or AWS S3.

---

## 🧭 Routing Reference

The application uses standard `react-router-dom` dynamic routing. Below is the mapping configured in `main.jsx`:

| Path | Element | Description |
| :--- | :--- | :--- |
| `/` | `App` | Core FaiDev Landing Page |
| `/login` | `Login` | Sign-in interface |
| `/book-call` | `BookCall` | Consultancy call scheduler page |
| `/checkout/:plan` | `Checkout` | Checkout interface with plan parameter resolution (`basic`/`pro`/`enterprise`) |
| `/About` | `About` | Company summary & mission |
| `/privacy-policy` | `PrivacyPolicy` | Privacy policies |
| `/terms-of-service` | `TermsOfService` | Term stipulations |
| `/refund-policy` | `RefundPolicy` | Refund stipulations |

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👤 Author

Made with ❤️ by [Faizan-Fr-Dev](https://github.com/Faizan-Fr-Dev)
