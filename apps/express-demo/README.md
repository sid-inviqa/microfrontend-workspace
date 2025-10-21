# Express Demo

A full-featured microfrontend demonstration using Express.js with Server-Side Rendering (SSR) and client-side hydration. This example showcases the complete [@repo/react-remote](../../packages/react-remote) pattern for building production-ready, independently deployable React microfrontends.

## 🎯 Overview

This example demonstrates a **hybrid rendering pattern** where React components are server-rendered on each request and then hydrated on the client for full interactivity. This provides the best of both worlds: fast initial page loads with SEO benefits, plus rich client-side interactions.

## ✨ Features

- **🖥️ Server-Side Rendering (SSR)** - Components rendered on the server for each request
- **⚡ Client-Side Hydration** - React hydrates server HTML for interactivity
- **🔄 Hot Reload** - Fast development with ts-node-dev
- **🎨 Tailwind CSS** - Fully styled with Tailwind utilities
- **📦 Shared UI Components** - Uses `@repo/ui` components from the monorepo
- **🚀 Production Ready** - Optimized build with TypeScript compilation
- **🔌 Microfrontend Ready** - Designed to be embedded in host applications

## 🏗️ Architecture

```text
┌─────────────────────────────────────────────────┐
│              Client Request                     │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│           Express Server (:3005)                │
├─────────────────────────────────────────────────┤
│  • Serves static assets (CSS, JS)               │
│  • Provides RemoteAppServer endpoint            │
│  • Renders React components to HTML             │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│         RemoteAppServer Response                │
├─────────────────────────────────────────────────┤
│  • html: Pre-rendered React component           │
│  • css: Array of stylesheet URLs                │
│  • js: Array of script URLs                     │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│        Host App (RemoteAppHost)                 │
├─────────────────────────────────────────────────┤
│  • Injects HTML into the page                   │
│  • Loads CSS and JS assets                      │
│  • React hydrates for interactivity             │
└─────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ and npm installed
- Dependencies installed at workspace root: `npm install`

### Development

```bash
# Start development server with hot-reload
npm run dev --workspace=express-demo

# Server will start at http://localhost:3005
```

### Production Build

```bash
# Build for production
npm run build --workspace=express-demo

# Output will be in ./dist directory

# Start production server
node apps/express-demo/dist/server.js
```

## 📁 Project Structure

```text
express-demo/
├── src/
│   ├── components/
│   │   └── App.tsx              # Main React component
│   ├── styles/
│   │   └── globals.css          # Tailwind CSS imports
│   ├── server.ts                # Express server with SSR
│   ├── client.ts                # Client-side hydration entry
│   └── service.ts               # RemoteAppService configuration
├── dist/                        # Build output (generated)
│   ├── server.js
│   ├── client.js
│   ├── components/
│   └── public/
│       ├── bundle.js
│       └── styles.css
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🔧 Build Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start development server with hot-reload |
| `build` | Full production build (CSS + client + server) |
| `build:css` | Compile and minify Tailwind CSS |
| `build:client` | Bundle client-side React with esbuild |

## 🔌 Integration with Host Apps

The Express app exposes a RemoteAppServer endpoint that can be consumed by any host application:

```tsx
import RemoteAppHost from "@repo/react-remote/remote-app-host";

function HostApp() {
  return (
    <RemoteAppHost
      url="http://localhost:3005"
      pathRewriteMap={{
        "/public": "http://localhost:3005/public",
      }}
    />
  );
}
```

## 📡 API Endpoints

### `GET /`

Returns an HTML fragment with the server-rendered React component:

**Response Headers:**

```text
Content-Type: text/html; charset=utf-8
```

**Response Body:**

```html
<link rel="stylesheet" href="/public/styles.css">
<div id="demo-remote-app">
  <!-- Server-rendered React component HTML -->
</div>
<script>
  var REMOTE_APP_SERVICE_PROPS = window.__REMOTE_APP_SERVICE_PROPS || {};
  REMOTE_APP_SERVICE_PROPS["demo-remote-app"] = {...};
  window.__REMOTE_APP_SERVICE_PROPS = REMOTE_APP_SERVICE_PROPS;
</script>
<script src="/public/bundle.js"></script>
```

The HTML fragment includes:

- `<link>` tag for Tailwind CSS styles
- Server-rendered component HTML wrapped in a div with the service ID
- Inline `<script>` with server-side props for client hydration
- `<script>` tag to load the client-side React bundle

### `GET /public/*`

Serves static assets (CSS, JavaScript, images).

## 🛠️ Technology Stack

- **Express 4** - Lightweight web server framework
- **React 19** - UI library with concurrent features
- **TypeScript 5.9** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **esbuild** - Fast JavaScript bundler
- **ts-node-dev** - TypeScript development with hot-reload
- **@repo/react-remote** - Microfrontend orchestration
- **@repo/ui** - Shared component library

## 💡 Use Cases

- Dynamic microfrontends that need server-side rendering
- Components requiring SEO optimization
- Applications with server-side data fetching requirements
- Microfrontends that need to be deployed independently
- Teams working on isolated features within a larger application

## 🚀 Deployment

### Deploy to Cloud Platforms

```bash
# Build the application
npm run build --workspace=express-demo

# Deploy dist folder to:
# - AWS Elastic Beanstalk
# - Google Cloud Run
# - Azure App Service
# - Heroku
# - Railway
```

### Docker Deployment

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY dist ./dist
EXPOSE 3005
CMD ["node", "dist/server.js"]
```

## 🔗 Related

- [Static Bundle](../static-bundle) - Pre-built static HTML approach
- [Lambda SSR Only](../lambda-ssr-only) - Server-side only rendering for Lambda
- [Host App](../host) - Next.js host application

## 📝 Configuration

This app uses shared monorepo configurations:

- ESLint: `@repo/eslint-config/react-internal`
- TypeScript: `@repo/typescript-config/react-library.json`

## 🎯 Key Concepts

### Server-Side Rendering (SSR)

The Express server renders React components to HTML strings using `ReactDOMServer.renderToString()`, providing fast initial page loads and SEO benefits.

### Client-Side Hydration

After the server-rendered HTML loads, React "hydrates" it on the client, attaching event handlers and making it interactive without a full re-render.

### RemoteAppService

The service configuration handles the metadata and asset URLs needed for the host application to properly integrate the microfrontend.

## 📄 License

Part of the microfrontend workspace monorepo.
