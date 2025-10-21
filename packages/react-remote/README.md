# @repo/react-remote

The core microfrontend orchestration library that enables runtime integration of independently deployed React applications. This package provides the building blocks for implementing server-side rendering, client-side hydration, and remote app composition.

## 🎯 Overview

`@repo/react-remote` provides a lightweight, flexible framework for building microfrontends with React. It handles the complexities of server-side rendering, client-side hydration, and remote fragment fetching, allowing you to focus on building your application.

## 📦 What's Included

### Core Classes

| Class | Purpose | Used By |
|-------|---------|---------|
| **RemoteAppService** | Registers and manages a React component with a unique ID | Remote apps (service definition) |
| **RemoteAppServer** | Express server that renders React components to HTML | Remote apps (server-side) |
| **RemoteAppClient** | Hydrates server-rendered HTML on the client | Remote apps (client-side) |
| **RemoteAppHost** | Next.js component that fetches and renders remote apps | Host apps (integration) |

### Type Definitions

- `RemoteAppComponent<P>` - Type for React components used as remote apps
- Window interface extensions for hydration props

## 🚀 Installation

This package is part of the monorepo and is automatically available to all workspace apps:

```json
{
  "dependencies": {
    "@repo/react-remote": "*"
  }
}
```

## 📚 Usage Guide

### 1. Define a Remote App Service

The service registers your React component with a unique identifier:

```typescript
// service.ts
import RemoteAppService from "@repo/react-remote/remote-app-service";
import App from "./App";

const MyRemoteAppService = new RemoteAppService({
  id: "my-remote-app",      // Unique identifier
  component: App,            // Your React component
});

export default MyRemoteAppService;
```

### 2. Set Up Server-Side Rendering

Create an Express server that renders your component:

```typescript
// server.ts
import RemoteAppServer from '@repo/react-remote/remote-app-server';
import MyRemoteAppService from './service';
import path from 'path';

const remoteAppServer = new RemoteAppServer({
  service: MyRemoteAppService,
  port: 3005,
  stylesheetPath: '/public/styles.css',  // CSS file path
  bundlePath: '/public/bundle.js',       // Client bundle path
  publicPath: path.join(__dirname, 'public'),
  getServerSideProps: async () => {
    // Optional: Fetch data on the server
    return { message: 'Hello from server!' };
  },
});

remoteAppServer.listen(3005, () => {
  console.log('Server running on http://localhost:3005');
});
```

**Configuration Options:**

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `service` | `RemoteAppService` | ✅ | The service instance |
| `port` | `number \| string` | ✅ | Server port |
| `stylesheetPath` | `string` | ❌ | Path to CSS file (relative to server root) |
| `inlineStyleString` | `string` | ❌ | Inline CSS string to embed |
| `bundlePath` | `string` | ❌ | Path to client JS bundle (for hydration) |
| `publicPath` | `string` | ❌ | Absolute path to static files directory |
| `getServerSideProps` | `() => Promise<P>` | ❌ | Function to fetch server-side data |

### 3. Set Up Client-Side Hydration

Hydrate the server-rendered HTML to make it interactive:

```typescript
// client.ts
import RemoteAppClient from "@repo/react-remote/remote-app-client";
import MyRemoteAppService from "./service";

const remoteAppClient = new RemoteAppClient({
  service: MyRemoteAppService,
});

remoteAppClient.hydrate();
```

**What Hydration Does:**

1. Finds the container element with the service ID
2. Retrieves server-side props from `window.__REMOTE_APP_SERVICE_PROPS`
3. Hydrates the React component, attaching event handlers
4. Makes the component fully interactive

### 4. Integrate in Host Application

Use `RemoteAppHost` to fetch and render the remote app:

```tsx
// page.tsx (Next.js App Router)
import RemoteAppHost from "@repo/react-remote/remote-app-host";

export default function Page() {
  return (
    <div>
      <h1>My Host Application</h1>
      
      {/* Basic usage */}
      <RemoteAppHost url="http://localhost:3005" />
      
      {/* With path rewriting for assets */}
      <RemoteAppHost
        url="http://localhost:3005"
        pathRewriteMap={{
          "/public": "http://localhost:3005/public",
        }}
      />
    </div>
  );
}
```

**RemoteAppHost Props:**

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `url` | `string` | ✅ | URL of the remote app endpoint |
| `pathRewriteMap` | `Record<string, string>` | ❌ | Map of paths to rewrite in the HTML response |

## 🔄 Complete Workflow

### Server-Side Rendering Flow

```text
1. Request → RemoteAppServer receives request
2. Fetch → getServerSideProps() fetches data (if defined)
3. Render → React component rendered to HTML string
4. Compose → HTML composed with CSS links and JS bundle
5. Embed Props → Server props embedded in <script> tag
6. Response → Complete HTML fragment returned
```

### Client-Side Hydration Flow

```text
1. Load → Browser loads HTML with embedded bundle
2. Execute → Client bundle executes
3. Find → RemoteAppClient finds container by service ID
4. Props → Retrieves server props from window object
5. Hydrate → React hydrates the component
6. Interactive → Component now fully interactive
```

### Host Integration Flow

```text
1. Fetch → RemoteAppHost fetches HTML from remote URL
2. Rewrite → Applies pathRewriteMap transformations
3. Clean → Removes unwanted HTML tags (DOCTYPE, html, head, body)
4. Render → Injects HTML into the page using dangerouslySetInnerHTML
5. Display → Remote app appears integrated in host
```

## 🎨 Rendering Patterns

### Pattern 1: SSR + Hydration (Full Interactivity)

**Use Case:** Dynamic, interactive components

```typescript
// Includes both stylesheetPath and bundlePath
const server = new RemoteAppServer({
  service: MyService,
  port: 3005,
  stylesheetPath: '/public/styles.css',
  bundlePath: '/public/bundle.js',  // ← Enables hydration
  publicPath: path.join(__dirname, 'public'),
});
```

**Result:** Server renders → Client hydrates → Fully interactive

### Pattern 2: SSR Only (No Client JS)

**Use Case:** Static content, minimal payload

```typescript
// Only includes stylesheetPath, no bundlePath
const server = new RemoteAppServer({
  service: MyService,
  port: 3010,
  stylesheetPath: '/public/styles.css',
  // No bundlePath = no client-side JS
  publicPath: path.join(__dirname, 'public'),
});
```

**Result:** Server renders → Pure HTML/CSS → No interactivity

### Pattern 3: Static Build + Hydration

**Use Case:** Pre-rendered content with interactivity, CDN deployment

```typescript
// Build-time rendering using RemoteAppServer
const remoteAppServer = new RemoteAppServer({
  service: MyService,
  port: 3020,
  stylesheetPath: '/styles.css',
  bundlePath: '/bundle.js',  // ← Enables hydration
  getServerSideProps: fetchServerSideProps,
});

// Render at build time and write to file
const html = await remoteAppServer.renderToString();
fs.writeFileSync('dist/index.html', html);
```

**Result:** Pre-built HTML file → Deploy to CDN → Client hydrates → Interactive

## 📡 Server Response Format

The `RemoteAppServer` returns an HTML fragment (not JSON):

**Response Headers:**

```text
Content-Type: text/html; charset=utf-8
```

**Response Body:**

```html
<link rel="stylesheet" href="/public/styles.css">
<div id="my-remote-app">
  <!-- Server-rendered React component HTML -->
</div>
<script>
  var REMOTE_APP_SERVICE_PROPS = window.__REMOTE_APP_SERVICE_PROPS || {};
  REMOTE_APP_SERVICE_PROPS["my-remote-app"] = {"message":"Hello from server!"};
  window.__REMOTE_APP_SERVICE_PROPS = REMOTE_APP_SERVICE_PROPS;
</script>
<script src="/public/bundle.js"></script>
```

## 🛠️ Advanced Usage

### Custom Server-Side Data Fetching

```typescript
const server = new RemoteAppServer({
  service: MyService,
  port: 3005,
  stylesheetPath: '/public/styles.css',
  bundlePath: '/public/bundle.js',
  getServerSideProps: async () => {
    // Fetch from API
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    
    // Fetch from database
    const user = await db.users.findById(123);
    
    return {
      data,
      user,
      timestamp: new Date().toISOString(),
    };
  },
});
```

### Inline Styles Instead of Stylesheet

```typescript
const server = new RemoteAppServer({
  service: MyService,
  port: 3005,
  inlineStyleString: `
    .container { padding: 20px; }
    .title { font-size: 24px; }
  `,
  bundlePath: '/public/bundle.js',
});
```

### Dynamic Path Rewriting

```tsx
const pathMap = process.env.NODE_ENV === 'production'
  ? {
      "/public": "https://cdn.example.com/remote-app/public",
    }
  : {
      "/public": "http://localhost:3005/public",
    };

<RemoteAppHost url={remoteUrl} pathRewriteMap={pathMap} />
```

### Error Handling

The `RemoteAppHost` automatically handles errors:

```tsx
// If fetch fails or returns non-200 status
<div style={{ color: "red" }}>Error: Failed to fetch: 404</div>

// If an exception occurs
<div style={{ color: "red" }}>Error: Connection refused</div>
```

## 📖 API Reference

### RemoteAppService

```typescript
class RemoteAppService<P = object> {
  constructor(config: {
    id: string;
    component: RemoteAppComponent<P> | null;
  });
  
  getId(): string;
}
```

### RemoteAppServer

```typescript
class RemoteAppServer<P = object> {
  constructor(config: {
    service: RemoteAppService<P>;
    port: number | string;
    getServerSideProps?: () => Promise<P>;
    stylesheetPath?: string;
    inlineStyleString?: string;
    bundlePath?: string;
    publicPath?: string;
  });
  
  listen(port?: number | string, callback?: () => void): void;
  renderToString(): Promise<string>;
}
```

### RemoteAppClient

```typescript
class RemoteAppClient<P extends object = object> {
  constructor(config: {
    service: RemoteAppService<P>;
  });
  
  hydrate(): void;
}
```

### RemoteAppHost

```typescript
async function RemoteAppHost(props: {
  url: string;
  pathRewriteMap?: Record<string, string>;
}): Promise<JSX.Element>;
```

## 🎯 Real-World Examples

### Express Demo (SSR + Hydration)

Complete example with server-side rendering and client-side hydration:

- **Service:** [express-demo/src/service.ts](../../apps/express-demo/src/service.ts)
- **Server:** [express-demo/src/server.ts](../../apps/express-demo/src/server.ts)
- **Client:** [express-demo/src/client.ts](../../apps/express-demo/src/client.ts)
- **Component:** [express-demo/src/components/App.tsx](../../apps/express-demo/src/components/App.tsx)

### Lambda SSR Only (Pure SSR)

Serverless-optimized with no client-side JavaScript:

- **Service:** [lambda-ssr-only/src/index.tsx](../../apps/lambda-ssr-only/src/index.tsx)
- **Component:** [lambda-ssr-only/src/App.tsx](../../apps/lambda-ssr-only/src/App.tsx)

### Static Bundle (Pre-built + Hydration)

Build-time rendering with client-side hydration:

- **Service:** [static-bundle/src/service.ts](../../apps/static-bundle/src/service.ts)
- **Build:** [static-bundle/src/build-html.ts](../../apps/static-bundle/src/build-html.ts)
- **Client:** [static-bundle/src/client.tsx](../../apps/static-bundle/src/client.tsx)

### Host App (Integration)

Next.js app that integrates all remote apps:

- **Integration:** [host/app/page.tsx](../../apps/host/app/page.tsx)

## 🔧 Configuration

This package uses shared monorepo configurations:

- **ESLint:** `@repo/eslint-config/react-internal`
- **TypeScript:** `@repo/typescript-config/react-library.json`

## 🤝 Contributing

When adding features to this library:

1. Ensure backward compatibility with existing apps
2. Add TypeScript types for all new APIs
3. Update this README with usage examples
4. Test with all three rendering patterns (SSR+Hydration, SSR Only, Static)
5. Consider performance implications for serverless environments

## 📝 Design Principles

1. **Simplicity** - Minimal API surface, easy to understand
2. **Flexibility** - Support multiple rendering patterns
3. **Performance** - Optimized for both server and client
4. **Type Safety** - Full TypeScript support
5. **Independence** - Each remote app deploys independently
6. **Composability** - Easy to integrate multiple remote apps

## 📄 License

Part of the microfrontend workspace monorepo.
