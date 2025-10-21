# Host App

A Next.js 15 application that serves as the **microfrontend host**, orchestrating and composing multiple independently deployed React microfrontends into a unified user experience. This app demonstrates the power of the [@repo/react-remote](../../packages/react-remote) architecture for building scalable, team-independent frontend systems.

## 🎯 Overview

The host app is the **container application** that fetches and renders remote microfrontends from various sources. It provides the main navigation, layout, and shared context while embedding independently deployed features and components from remote apps.

## ✨ Features

- **🔌 Microfrontend Composition** - Seamlessly integrates multiple remote apps
- **⚡ Next.js 15** - Latest Next.js with App Router and React Server Components
- **🎨 Tailwind CSS 4** - Modern utility-first styling
- **🔄 Dynamic Loading** - Remote apps loaded at runtime, not build time
- **📦 Path Rewriting** - Smart asset path resolution for remote apps
- **🚀 Production Ready** - Optimized build with static generation where possible
- **🔐 Isolated Deployments** - Each remote app deployed independently

## 🏗️ Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                    Host App (Next.js)                       │
│                    http://localhost:3100                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────────────────────────────────────────┐          │
│   │        RemoteAppHost Component              │          │
│   │        url: http://localhost:3005           │          │
│   └──────────────────┬──────────────────────────┘          │
│                      │                                      │
│                      ▼                                      │
│   ┌─────────────────────────────────────────────┐          │
│   │   Express Demo (SSR + Hydration)            │          │
│   │   • Server-side rendered HTML               │          │
│   │   • Client-side hydration                   │          │
│   │   • Interactive counter component           │          │
│   └─────────────────────────────────────────────┘          │
│                                                             │
│   ┌─────────────────────────────────────────────┐          │
│   │        RemoteAppHost Component              │          │
│   │        url: http://localhost:3010           │          │
│   └──────────────────┬──────────────────────────┘          │
│                      │                                      │
│                      ▼                                      │
│   ┌─────────────────────────────────────────────┐          │
│   │   Lambda SSR Only (Pure SSR)                │          │
│   │   • Server-side rendered HTML               │          │
│   │   • No client-side JS                       │          │
│   │   • Dynamic data display                    │          │
│   └─────────────────────────────────────────────┘          │
│                                                             │
│   ┌─────────────────────────────────────────────┐          │
│   │        Host App Content                     │          │
│   │   • Navigation                              │          │
│   │   • Shared layout                           │          │
│   │   • Local content and features              │          │
│   └─────────────────────────────────────────────┘          │
│                                                             │
│   ┌─────────────────────────────────────────────┐          │
│   │        RemoteAppHost Component              │          │
│   │        url: http://localhost:3020           │          │
│   └──────────────────┬──────────────────────────┘          │
│                      │                                      │
│                      ▼                                      │
│   ┌─────────────────────────────────────────────┐          │
│   │   Static Bundle (Pre-built HTML)            │          │
│   │   • Pre-rendered static HTML                │          │
│   │   • Client-side hydration                   │          │
│   │   • CDN-optimized delivery                  │          │
│   └─────────────────────────────────────────────┘          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ and npm installed
- Dependencies installed at workspace root: `npm install`
- All remote apps running (express-demo, lambda-ssr-only, static-bundle)

### Start Remote Apps

```bash
# Terminal 1: Express Demo
npm run dev --workspace=express-demo

# Terminal 2: Lambda SSR Only
npm run dev --workspace=lambda-ssr-only

# Terminal 3: Static Bundle
npm run dev --workspace=static-bundle
```

### Development

```bash
# Terminal 4: Host App
npm run dev --workspace=host-app

# App will be available at http://localhost:3100
```

### Production Build

```bash
# Build all apps
npm run build --workspace=express-demo
npm run build --workspace=lambda-ssr-only
npm run build --workspace=static-bundle
npm run build --workspace=host-app

# Start production host
npm run start --workspace=host-app
```

## 📁 Project Structure

```text
host/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Home page with RemoteAppHost usage
│   └── globals.css             # Global Tailwind styles
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tailwind.config.ts
```

## 🔧 Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start Next.js development server on port 3100 |
| `build` | Build optimized production bundle |
| `start` | Start production server on port 3100 |
| `lint` | Run ESLint with Next.js rules |

## 🔌 Remote App Integration

### Basic Usage

```tsx
import RemoteAppHost from "@repo/react-remote/remote-app-host";

export default function Page() {
  return (
    <RemoteAppHost url="http://localhost:3005" />
  );
}
```

### With Path Rewriting

When remote apps serve assets from different paths, use `pathRewriteMap`:

```tsx
<RemoteAppHost
  url="http://localhost:3005"
  pathRewriteMap={{
    "/public": "http://localhost:3005/public",
  }}
/>
```

### Multiple Remote Apps

```tsx
export default function Page() {
  return (
    <div>
      <RemoteAppHost url="http://localhost:3005" />
      <RemoteAppHost url="http://localhost:3010" />
      <RemoteAppHost url="http://localhost:3020" />
    </div>
  );
}
```

## 🛠️ Technology Stack

- **Next.js 15** - React framework with App Router
- **React 19** - UI library with Server Components
- **TypeScript 5** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **@repo/react-remote** - Microfrontend orchestration
- **eslint-config-next** - Next.js linting rules

## 💡 Use Cases

- **Large-scale applications** - Break monoliths into independent teams
- **Multi-team development** - Teams own and deploy features independently
- **Gradual migrations** - Migrate from legacy apps piece by piece
- **A/B testing** - Deploy different versions of features independently
- **White-label solutions** - Compose different features for different clients
- **Marketplace platforms** - Integrate third-party features/plugins

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy host app
cd apps/host
vercel --prod
```

### Environment Variables

Configure remote app URLs for production:

```env
# .env.production
NEXT_PUBLIC_EXPRESS_DEMO_URL=https://express-demo.example.com
NEXT_PUBLIC_LAMBDA_SSR_URL=https://lambda-ssr.example.com
NEXT_PUBLIC_STATIC_BUNDLE_URL=https://static-bundle.example.com
```

Update `page.tsx`:

```tsx
const expressUrl = process.env.NEXT_PUBLIC_EXPRESS_DEMO_URL || 'http://localhost:3005';

<RemoteAppHost url={expressUrl} />
```

## 🔐 Security Considerations

### Content Security Policy

Configure CSP headers in `next.config.ts`:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "script-src 'self' 'unsafe-inline' https://trusted-remote-apps.com"
          }
        ]
      }
    ];
  }
};
```

### CORS Configuration

Ensure remote apps allow requests from the host domain:

```typescript
// Remote app server
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'https://host-app.com');
  next();
});
```

## 📊 Performance Optimization

### Parallel Loading

Remote apps are loaded in parallel for optimal performance:

```tsx
// All three load simultaneously
<RemoteAppHost url="http://localhost:3005" />
<RemoteAppHost url="http://localhost:3010" />
<RemoteAppHost url="http://localhost:3020" />
```

### Error Boundaries

Wrap RemoteAppHost components in error boundaries:

```tsx
import { ErrorBoundary } from 'react-error-boundary';

<ErrorBoundary fallback={<div>Failed to load remote app</div>}>
  <RemoteAppHost url="http://localhost:3005" />
</ErrorBoundary>
```

### Loading States

Show loading indicators while remote apps load:

```tsx
import { Suspense } from 'react';

<Suspense fallback={<LoadingSpinner />}>
  <RemoteAppHost url="http://localhost:3005" />
</Suspense>
```

## 🔗 Connected Remote Apps

- **[Express Demo](../express-demo)** - Port 3005 - Full SSR with hydration
- **[Lambda SSR Only](../lambda-ssr-only)** - Port 3010 - Pure server-side rendering
- **[Static Bundle](../static-bundle)** - Port 3020 - Pre-built static HTML

## 📝 Configuration

This app uses shared monorepo configurations:

- ESLint: `@repo/eslint-config/next-js`
- TypeScript: `@repo/typescript-config/nextjs.json`

## 🎯 Key Concepts

### Microfrontend Architecture

The host app follows the **micro-frontend pattern** where:

- Each feature/section is independently developed and deployed
- Teams work autonomously without blocking each other
- Features can use different tech stacks (within React ecosystem)
- Updates to one microfrontend don't require redeploying the host

### Runtime Integration

Unlike build-time integration (Module Federation), this approach:

- ✅ Loads microfrontends at runtime via HTTP
- ✅ No shared dependencies coordination needed
- ✅ True deployment independence
- ✅ Works across different domains/CDNs

### Server-Side Integration

RemoteAppHost works on both server and client:

- Server: Fetches and renders remote HTML during SSR
- Client: Hydrates remote components for interactivity

## 📄 License

Part of the microfrontend workspace monorepo.
