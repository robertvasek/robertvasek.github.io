# robertvasek.github.io

Personal website & portfolio of Robert Vasek — built with **React 18**, **TypeScript**, and **Vite**, deployed automatically to [GitHub Pages](https://robertvasek.github.io) via GitHub Actions.

---

## 🚀 Tech Stack

| Tool | Purpose |
|------|---------|
| [React 18](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite 5](https://vitejs.dev) | Build tool & dev server |
| [React Router v6](https://reactrouter.com) | Client-side routing |
| [ESLint](https://eslint.org) | Linting |
| [Prettier](https://prettier.io) | Code formatting |
| [GitHub Actions](https://github.com/features/actions) | CI / CD |
| [GitHub Pages](https://pages.github.com) | Hosting |

---

## 📁 Project Structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # CI/CD: auto-deploy to GitHub Pages on push to main
├── .vscode/                  # Shared VS Code settings & recommended extensions
├── public/
│   ├── .nojekyll             # Prevents GitHub Pages from running Jekyll
│   └── favicon.svg           # Site favicon
├── src/
│   ├── assets/
│   │   ├── fonts/            # Custom web fonts
│   │   ├── icons/            # SVG icon files
│   │   └── images/           # Static images / photos
│   ├── components/
│   │   ├── common/           # Generic reusable components (Button, Badge, Card …)
│   │   ├── layout/           # Structural components (Navbar, Footer, Layout …)
│   │   └── sections/         # Page-level section components (Hero, About, Projects …)
│   ├── hooks/                # Custom React hooks
│   ├── lib/
│   │   └── constants.ts      # Site-wide constants (title, nav links, social URLs …)
│   ├── pages/                # Top-level route components (Home, About, Projects …)
│   ├── styles/
│   │   └── index.css         # Global styles, design tokens, CSS reset
│   ├── types/
│   │   └── index.ts          # Shared TypeScript interfaces & types
│   ├── utils/
│   │   └── index.ts          # Pure utility functions
│   ├── App.tsx               # Root component — router & route definitions
│   └── main.tsx              # React entry point
├── index.html                # Vite HTML template
├── vite.config.ts            # Vite configuration (base path, aliases)
├── tsconfig.json             # TypeScript compiler options
├── .eslintrc.cjs             # ESLint rules
├── .prettierrc               # Prettier formatting options
├── .gitignore
└── package.json
```

---

## 🛠️ Local Development

**Prerequisites:** Node.js ≥ 20, npm ≥ 9

```bash
# 1. Clone the repo
git clone https://github.com/robertvasek/robertvasek.github.io.git
cd robertvasek.github.io

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
# → http://localhost:5173
```

Other useful commands:

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
npm run format    # Run Prettier
```

---

## 🚢 Deployment

### Automatic (recommended)

Every push to the `main` branch triggers the [deploy workflow](.github/workflows/deploy.yml), which:
1. Installs dependencies
2. Runs `npm run build`
3. Uploads `dist/` to GitHub Pages

**One-time setup:**  
In your repo → *Settings → Pages → Source* → set to **GitHub Actions**.

### Manual

```bash
npm run deploy
```

This builds the project and publishes the `dist/` folder to the `gh-pages` branch using the `gh-pages` npm package.

---

## 📄 License

MIT © Robert Vasek
