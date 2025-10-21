# Static Bundle Demo

A production-ready microfrontend demonstration that uses [@repo/react-remote](../../packages/react-remote) to prebuild and bundle static HTML fragments with embedded React components. This approach enables deployment to static file hosting services (AWS S3, Cloudflare Pages, Netlify, etc.) for optimal performance and cost efficiency.

## 🎯 Overview

This example demonstrates a **static generation pattern** for microfrontends, where React components are pre-rendered to HTML at build time and then hydrated on the client side. This is ideal for content that doesn't require dynamic server-side data fetching but still needs client-side interactivity.

## ✨ Features

- **📦 Pre-built Static HTML** - Components are rendered to HTML at build time
- **⚡ Client-Side Hydration** - React hydrates the pre-rendered HTML for interactivity
- **🎨 Tailwind CSS** - Fully styled with Tailwind utilities
- **🔄 Shared UI Components** - Uses `@repo/ui` components from the monorepo
- **📱 Production Ready** - Optimized bundle with minified assets
- **☁️ CDN-Friendly** - Deploy to any static hosting service

## 🏗️ Architecture

```text
┌─────────────────────────────────────────────────┐
│              Build Process                      │
├─────────────────────────────────────────────────┤
│  1. Compile TypeScript & React components       │
│  2. Process Tailwind CSS                        │
│  3. Bundle client-side JavaScript with esbuild  │
│  4. Pre-render HTML with server-side props      │
│  5. Generate static bundle ready for deployment │
└─────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────┐
│           Static Bundle Output                  │
├─────────────────────────────────────────────────┤
│  • index.html    - Pre-rendered HTML            │
│  • bundle.js     - Minified React bundle        │
│  • styles.css    - Compiled Tailwind CSS        │
│  • manifest.json - Metadata for host apps       │
└─────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────┐
│        Host App (RemoteAppHost)                 │
├─────────────────────────────────────────────────┤
│  Fetches and embeds the static fragment         │
│  with proper path mapping for assets            │
└─────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ and npm installed
- Dependencies installed at workspace root: `npm install`

### Development

```bash
# Build and serve with hot-reload
npm run dev --workspace=static-bundle

# The app will be available at http://localhost:3020
```

### Production Build

```bash
# Build optimized static bundle
npm run build --workspace=static-bundle

# Output will be in ./dist directory
```

## 📁 Project Structure

```text
static-bundle/
├── src/
│   ├── App.tsx                    # Main React component
│   ├── client.tsx                 # Client-side hydration entry
│   ├── build-html.ts              # Build-time HTML generator
│   ├── fetch-server-side-props.ts # Server-side data fetching
│   ├── service.ts                 # Service configuration
│   └── styles.css                 # Tailwind CSS imports
├── dist/                          # Build output (generated)
│   ├── index.html
│   ├── bundle.js
│   ├── styles.css
│   └── manifest.json
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🔧 Build Scripts

| Script | Description |
|--------|-------------|
| `build` | Full production build (CSS + JS + HTML) |
| `build:css` | Compile and minify Tailwind CSS |
| `build:client` | Bundle React app with esbuild |
| `build:html` | Generate static HTML with pre-rendered content |
| `dev` | Build and serve locally with http-server |

## 🔌 Integration with Host Apps

The static bundle can be integrated into any host application using `RemoteAppHost`:

```tsx
import RemoteAppHost from "@repo/react-remote/remote-app-host";

function HostApp() {
  return (
    <RemoteAppHost
      url="http://localhost:3020"
      pathRewriteMap={{
        "/bundle.js": "http://localhost:3020/bundle.js",
        "/styles.css": "http://localhost:3020/styles.css",
      }}
    />
  );
}
```

## 📦 Deployment

### Deploy to AWS S3

```bash
# Build the bundle
npm run build --workspace=static-bundle

# Deploy to S3
aws s3 sync apps/static-bundle/dist s3://your-bucket-name/microfrontend-static/ --acl public-read
```

### Deploy to Netlify/Vercel

The `dist` folder can be deployed directly to any static hosting platform.

## 🛠️ Technology Stack

- **React 19** - UI library with concurrent features
- **TypeScript 5.9** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **esbuild** - Fast JavaScript bundler
- **@repo/react-remote** - Microfrontend orchestration
- **@repo/ui** - Shared component library

## 💡 Use Cases

- Marketing pages and landing pages embedded in main applications
- Static widgets and components that don't need server-side data
- High-traffic components that benefit from CDN caching
- Microfrontends that need to be deployed independently
- Content that changes infrequently but needs interactivity

## 🔗 Related

- [Express Demo](../express-demo) - Full SSR with Express server
- [Lambda SSR Only](../lambda-ssr-only) - Server-side only rendering for Lambda
- [Host App](../host) - Next.js host application

## 📝 Configuration

This app uses shared monorepo configurations:

- ESLint: `@repo/eslint-config/react-internal`
- TypeScript: `@repo/typescript-config/react-library.json`

## 📄 License

Part of the microfrontend workspace monorepo.
