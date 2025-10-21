# Lambda SSR Only Demo

A specialized microfrontend implementation designed for serverless environments (AWS Lambda, Cloudflare Workers, Vercel Functions) that renders React components server-side without client-side hydration. This approach is optimized for use cases where interactivity isn't required but server-side rendering is essential.

## 🎯 Overview

This example demonstrates a **pure server-side rendering pattern** where React components are rendered to static HTML on each request without any client-side JavaScript. This results in the smallest possible payload and fastest possible page loads for content-focused microfrontends.

## ✨ Features

- **🖥️ Pure Server-Side Rendering** - Components rendered entirely on the server
- **🚫 Zero Client-Side JS** - No React bundle shipped to the client
- **⚡ Ultra-Fast Load Times** - Minimal payload size
- **🎨 Tailwind CSS** - Fully styled without JavaScript overhead
- **🔄 Dynamic Data Fetching** - Server-side data fetching at render time
- **☁️ Serverless Optimized** - Perfect for Lambda, Cloudflare Workers, Edge Functions
- **📦 Shared Components** - Uses `@repo/react-remote` for microfrontend patterns

## 🏗️ Architecture

```text
┌─────────────────────────────────────────────────┐
│              Client Request                     │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│         Serverless Function / Lambda            │
├─────────────────────────────────────────────────┤
│  1. Receive request                             │
│  2. Fetch server-side data (API calls, DB)      │
│  3. Render React component to static HTML       │
│  4. Return HTML with inline CSS                 │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│         RemoteAppServer Response                │
├─────────────────────────────────────────────────┤
│  • html: Fully rendered static HTML             │
│  • css: Array of stylesheet URLs                │
│  • js: [] (empty - no client-side JS)           │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│        Host App (RemoteAppHost)                 │
├─────────────────────────────────────────────────┤
│  Injects static HTML into the page              │
│  No hydration - pure HTML content               │
└─────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ and npm installed
- Dependencies installed at workspace root: `npm install`

### Development

```bash
# Start development server
npm run dev --workspace=lambda-ssr-only

# Server will start at http://localhost:3010
```

### Production Build

```bash
# Build CSS assets
npm run build --workspace=lambda-ssr-only

# Output will be in ./dist/public directory
```

## 📁 Project Structure

```text
lambda-ssr-only/
├── src/
│   ├── App.tsx                    # Main React component
│   ├── index.tsx                  # Lambda handler / server entry
│   ├── fetch-server-side-data.ts  # Data fetching logic
│   └── styles.css                 # Tailwind CSS imports
├── dist/
│   └── public/
│       └── styles.css             # Compiled Tailwind CSS
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🔧 Build Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start development server with hot-reload |
| `build` | Build CSS assets for production |
| `build:css` | Compile and minify Tailwind CSS |

## 🔌 Integration with Host Apps

The Lambda SSR app can be consumed by any host application through RemoteAppHost:

```tsx
import RemoteAppHost from "@repo/react-remote/remote-app-host";

function HostApp() {
  return (
    <RemoteAppHost url="http://localhost:3010" />
  );
}
```

## 📡 Server Response

The endpoint returns an HTML fragment with the server-rendered component:

**Response Headers:**

```text
Content-Type: text/html; charset=utf-8
```

**Response Body:**

```html
<link rel="stylesheet" href="http://localhost:3010/public/styles.css">
<div id="lambda-ssr-app">
  <!-- Server-rendered React component HTML with inline data -->
</div>
```

Note: Unlike the Express Demo and Static Bundle, this response does **not** include any JavaScript bundles, as this is a pure SSR implementation without client-side hydration.

## 🛠️ Technology Stack

- **React 19** - UI library (server-side only)
- **TypeScript 5.9** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **ts-node-dev** - TypeScript development with hot-reload
- **@repo/react-remote** - Microfrontend orchestration

## 💡 Use Cases

- **Content-heavy pages** - Blog posts, articles, documentation
- **SEO-critical content** - Landing pages, product pages
- **Low-interactivity widgets** - News feeds, status displays, dashboards
- **Edge-rendered content** - Content served from CDN edge locations
- **Cost-sensitive applications** - Minimize compute time and bandwidth
- **Mobile-first content** - Reduce JavaScript payload for mobile users

## 🚀 Deployment

### Deploy to AWS Lambda

```typescript
// lambda-handler.ts
import { APIGatewayProxyHandler } from 'aws-lambda';
import { RemoteAppServer } from '@repo/react-remote/remote-app-server';
import { App } from './App';
import { fetchServerSideData } from './fetch-server-side-data';

export const handler: APIGatewayProxyHandler = async (event) => {
  const data = await fetchServerSideData();
  const html = RemoteAppServer.renderToString(<App {...data} />);
  
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      html,
      css: ['https://your-cdn.com/styles.css'],
      js: []
    })
  };
};
```

### Deploy to Cloudflare Workers

```typescript
// worker.ts
import { RemoteAppServer } from '@repo/react-remote/remote-app-server';
import { App } from './App';
import { fetchServerSideData } from './fetch-server-side-data';

export default {
  async fetch(request: Request): Promise<Response> {
    const data = await fetchServerSideData();
    const html = RemoteAppServer.renderToString(<App {...data} />);
    
    return new Response(JSON.stringify({
      html,
      css: ['https://your-cdn.com/styles.css'],
      js: []
    }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
```

## ⚡ Performance Benefits

### Comparison: Lambda SSR Only vs Full SSR + Hydration

| Metric | Lambda SSR Only | Full SSR + Hydration |
|--------|----------------|----------------------|
| Initial HTML Size | ~5 KB | ~5 KB |
| JavaScript Bundle | 0 KB | ~190 KB |
| Total Payload | ~5 KB | ~195 KB |
| Time to Interactive | Instant | 300-500ms |
| SEO Friendly | ✅ Yes | ✅ Yes |
| Client Interactivity | ❌ No | ✅ Yes |

## 🔄 Adding Client-Side Interactivity

If you need to add interactivity to this app, consider:

1. **Migrate to [Express Demo](../express-demo)** - Full SSR + hydration
2. **Hybrid Approach** - Keep SSR for content, add small vanilla JS scripts
3. **Progressive Enhancement** - Start with SSR, add JS for enhanced features

## 🔗 Related

- [Express Demo](../express-demo) - Full SSR with client-side hydration
- [Static Bundle](../static-bundle) - Pre-built static HTML approach
- [Host App](../host) - Next.js host application

## 📝 Configuration

This app uses shared monorepo configurations:

- ESLint: `@repo/eslint-config/react-internal`
- TypeScript: `@repo/typescript-config/react-library.json`

## 🎯 Key Concepts

### Server-Side Only Rendering

Components are rendered using `ReactDOMServer.renderToString()` but never hydrated on the client. This provides the HTML structure and styling without any JavaScript overhead.

### No Client Bundle

Unlike traditional SSR, there's no client-side React bundle. The rendered HTML is purely static, making it ideal for serverless environments with cold start considerations.

### Edge Computing Optimized

This pattern works exceptionally well with edge computing platforms where you want to minimize compute time and deliver content as quickly as possible.

## 📄 License

Part of the microfrontend workspace monorepo.
