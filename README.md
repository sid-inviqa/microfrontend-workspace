# Microfrontend Workspace

A production-ready **Turborepo monorepo** demonstrating modern microfrontend architecture patterns with React, TypeScript, and various rendering strategies. This workspace showcases how to build, deploy, and orchestrate independently developed and deployed frontend applications.

## 🎯 Overview

This project demonstrates three distinct microfrontend rendering patterns—all integrated into a unified Next.js host application. Each pattern is optimized for different use cases, from fully interactive server-side rendered apps to ultra-lightweight static content.

## ✨ Key Features

- **🔌 True Microfrontend Architecture** - Independent development, deployment, and runtime integration
- **⚡ Multiple Rendering Strategies** - SSR + Hydration, Pure SSR, and Static Generation
- **📦 Shared Component Library** - Reusable UI components across all apps
- **🎨 Consistent Styling** - Tailwind CSS 4 throughout the monorepo
- **🛠️ Shared Configuration** - Centralized ESLint and TypeScript configs
- **🚀 Production Ready** - Optimized builds with proper asset management
- **📊 Turborepo** - Intelligent build caching and parallel execution

## 📦 What's Inside?

### Applications

| App | Port | Description | Rendering Strategy |
|-----|------|-------------|-------------------|
| **[host](./apps/host)** | 3100 | Next.js 15 host application that orchestrates all microfrontends | Server Components + SSR |
| **[express-demo](./apps/express-demo)** | 3005 | Express server with full SSR and client-side hydration | SSR + Hydration |
| **[lambda-ssr-only](./apps/lambda-ssr-only)** | 3010 | Pure server-side rendering optimized for serverless | SSR Only (No JS) |
| **[static-bundle](./apps/static-bundle)** | 3020 | Pre-built static HTML with client hydration | Static + Hydration |

### Packages

| Package | Description |
|---------|-------------|
| **[@repo/react-remote](./packages/react-remote)** | Core microfrontend orchestration library with `RemoteAppHost`, `RemoteAppServer`, and `RemoteAppClient` |
| **[@repo/ui](./packages/ui)** | Shared React component library (Button, Card, Code components) |
| **[@repo/eslint-config](./packages/eslint-config)** | Shared ESLint configurations for React and Next.js applications |
| **[@repo/typescript-config](./packages/typescript-config)** | Shared TypeScript configurations for various project types |

### Technology Stack

- **React 19** - UI library with concurrent features and Server Components
- **Next.js 15** - React framework with App Router (host application)
- **TypeScript 5.9** - Type-safe development across all apps
- **Tailwind CSS 4** - Utility-first CSS framework
- **Turborepo** - High-performance build system for monorepos
- **esbuild** - Fast JavaScript bundler
- **Express 4** - Lightweight web server framework

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ installed
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd microfrontend-workspace

# Install dependencies
npm install
```

### Development

Start all applications in development mode:

```bash
# Terminal 1: Express Demo (SSR + Hydration)
npm run dev --workspace=express-demo

# Terminal 2: Lambda SSR Only (Pure SSR)
npm run dev --workspace=lambda-ssr-only

# Terminal 3: Static Bundle (Static + Hydration)
npm run dev --workspace=static-bundle

# Terminal 4: Host App (Next.js)
npm run dev --workspace=host-app
```

Then open <http://localhost:3100> to see the host app with all microfrontends integrated.

### Quick Start (Single App)

```bash
# Start just one app for testing
npm run dev --workspace=express-demo

# Visit http://localhost:3005
```

### Production Build

```bash
# Build all apps and packages
npm run build

# Or build specific apps
npm run build --workspace=express-demo
npm run build --workspace=host-app
```

### Using Turborepo

```bash
# Build everything with Turborepo (uses caching)
turbo build

# Build with filtering
turbo build --filter=host-app

# Run dev for specific app
turbo dev --filter=express-demo
```

## 🏗️ Architecture

```text
┌─────────────────────────────────────────────────────────────────┐
│                     Host App (Next.js 15)                       │
│                     http://localhost:3100                       │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              RemoteAppHost Components                  │    │
│  │  Orchestrate and compose remote microfrontends         │    │
│  └────────────────────────────────────────────────────────┘    │
│           │                │                │                   │
└───────────┼────────────────┼────────────────┼───────────────────┘
            │                │                │
            ▼                ▼                ▼
┌──────────────────┐ ┌──────────────┐ ┌───────────────────┐
│  Express Demo    │ │ Lambda SSR   │ │  Static Bundle    │
│  :3005           │ │ Only :3010   │ │  :3020            │
├──────────────────┤ ├──────────────┤ ├───────────────────┤
│ SSR + Hydration  │ │ SSR Only     │ │ Static + Hydration│
│ Interactive      │ │ Zero JS      │ │ CDN Optimized     │
│ Dynamic Data     │ │ Serverless   │ │ Pre-rendered      │
└──────────────────┘ └──────────────┘ └───────────────────┘
         │                  │                   │
         └──────────────────┴───────────────────┘
                            │
                            ▼
              ┌──────────────────────────────┐
              │   Shared Packages            │
              ├──────────────────────────────┤
              │ • @repo/react-remote         │
              │ • @repo/ui                   │
              │ • @repo/eslint-config        │
              │ • @repo/typescript-config    │
              └──────────────────────────────┘
```

## 🎯 Microfrontend Patterns Explained

### 1. **Express Demo** (SSR + Hydration)

**Best for**: Dynamic content that needs SEO and interactivity

- Server renders React components to HTML on each request
- Client hydrates the HTML for full interactivity
- Perfect for user dashboards, dynamic forms, and interactive widgets

### 2. **Lambda SSR Only** (Pure SSR)

**Best for**: Content-heavy pages without client interaction

- Pure server-side rendering with zero client JavaScript
- Ultra-fast load times and minimal payload
- Ideal for blog posts, documentation, status pages, and serverless environments

### 3. **Static Bundle** (Static + Hydration)

**Best for**: Pre-buildable content that needs interactivity

- Pre-rendered HTML at build time
- Client hydration for interactivity
- Perfect for marketing pages, landing pages, and CDN-cached content

## 🔌 How It Works

### Remote App Integration

Each microfrontend exposes an HTML endpoint that returns a complete HTML fragment with embedded styles and scripts:

```html
<link rel="stylesheet" href="/public/styles.css">
<div id="remote-app-id">
  <!-- Server-rendered React component HTML -->
</div>
<script>
  var REMOTE_APP_SERVICE_PROPS = {...};
</script>
<script src="/public/bundle.js"></script>
```

The host app uses `RemoteAppHost` to fetch and render these fragments:

```tsx
import RemoteAppHost from "@repo/react-remote/remote-app-host";

export default function Page() {
  return (
    <RemoteAppHost 
      url="http://localhost:3005"
      pathRewriteMap={{
        "/public": "http://localhost:3005/public"
      }}
    />
  );
}
```

## 📁 Project Structure

```text
microfrontend-workspace/
├── apps/
│   ├── express-demo/          # Express server with SSR + hydration
│   ├── lambda-ssr-only/       # Pure SSR for serverless
│   ├── static-bundle/         # Pre-built static HTML
│   └── host/                  # Next.js host application
├── packages/
│   ├── react-remote/          # Core microfrontend library
│   ├── ui/                    # Shared React components
│   ├── eslint-config/         # Shared ESLint configurations
│   └── typescript-config/     # Shared TypeScript configurations
├── turbo.json                 # Turborepo configuration
└── package.json               # Root package.json
```

## 💡 Use Cases

This architecture is ideal for:

- **Large-scale applications** - Multiple teams working independently
- **Gradual migrations** - Migrating from monoliths piece by piece
- **Multi-brand platforms** - Different compositions for different customers
- **A/B testing** - Deploy different versions independently
- **Performance optimization** - Choose the right rendering strategy per feature
- **Team autonomy** - Independent deployment cycles

## 🚀 Deployment

### Individual Apps

Each app can be deployed independently:

```bash
# Express Demo → Docker, AWS ECS, Cloud Run
# Lambda SSR Only → AWS Lambda, Cloudflare Workers, Vercel Functions
# Static Bundle → S3, Cloudflare Pages, Netlify
# Host App → Vercel, Netlify, AWS Amplify
```

### Example: Deploy Static Bundle to S3

```bash
npm run build --workspace=static-bundle
aws s3 sync apps/static-bundle/dist s3://your-bucket/microfrontend/
```

### Example: Deploy Host to Vercel

```bash
cd apps/host
vercel --prod
```

## 🛠️ Available Scripts

### Workspace Level

```bash
npm run build              # Build all apps and packages
npm run dev               # Start all apps in dev mode
npm run lint              # Lint all packages
```

### App Specific

```bash
npm run dev --workspace=express-demo      # Start Express demo
npm run build --workspace=host-app        # Build Next.js host
npm run lint --workspace=host-app         # Lint specific app
```

### Turborepo Commands

```bash
turbo build                              # Build with caching
turbo build --filter=host-app            # Build specific app
turbo dev --filter=express-demo          # Dev mode for one app
turbo build --force                      # Force rebuild (ignore cache)
```

## 🧪 Testing the System

1. Start all four applications (see [Development](#development) section)
2. Open <http://localhost:3100> in your browser
3. You should see the host app with three embedded microfrontends
4. Each microfrontend is loaded from its independent server
5. Try the interactive counter in Express Demo and Static Bundle
6. View the dynamic data in Lambda SSR Only

## 📚 Documentation

Each app has comprehensive documentation:

- [Host App Documentation](./apps/host/README.md)
- [Express Demo Documentation](./apps/express-demo/README.md)
- [Lambda SSR Only Documentation](./apps/lambda-ssr-only/README.md)
- [Static Bundle Documentation](./apps/static-bundle/README.md)

## 🔧 Configuration

### Shared ESLint Config

All apps use centralized ESLint configurations:

- `@repo/eslint-config/react-internal` - For React apps
- `@repo/eslint-config/next-js` - For Next.js apps
- `@repo/eslint-config/base` - Base configuration

### Shared TypeScript Config

All apps extend shared TypeScript configurations:

- `@repo/typescript-config/react-library.json` - For React apps
- `@repo/typescript-config/nextjs.json` - For Next.js apps
- `@repo/typescript-config/base.json` - Base configuration

## 🤝 Contributing

Each app follows consistent patterns:

1. TypeScript strict mode enabled
2. Tailwind CSS for styling
3. Shared UI components from `@repo/ui`
4. ESLint and TypeScript configs from shared packages
5. Comprehensive README documentation

### Future Enhancements

- **JSON Response Format**: Add optional JSON response format (when `Accept: application/json` header is present) that returns structured data:

  ```json
  {
    "html": "<div>...</div>",
    "css": ["http://localhost:3005/public/styles.css"],
    "js": ["http://localhost:3005/public/bundle.js"],
    "meta": {
      "id": "remote-app-id",
      "version": "1.0.0"
    }
  }
  ```

  This would provide more flexibility for different integration patterns and make it easier to parse the response programmatically.

## 📖 Learn More

### Microfrontend Resources

- [Micro Frontends Pattern](https://martinfowler.com/articles/micro-frontends.html)
- [Module Federation vs Runtime Integration](https://www.angulararchitects.io/en/blog/multi-framework-and-version-micro-frontends-with-module-federation-your-4-steps-guide/)

### Technology Resources

- [React 19 Documentation](https://react.dev/)
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Turborepo Features

- [Tasks](https://turborepo.com/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.com/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.com/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters)

## 📄 License

This project is a demonstration of microfrontend architecture patterns.
