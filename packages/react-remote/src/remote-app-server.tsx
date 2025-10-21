import express from "express";
import path from "path";
import RemoteAppService from "./remote-app-service";
import { RemoteAppComponent } from "./types";
import { renderToString } from "react-dom/server";

const PORT = process.env.PORT || 3012;

export default class RemoteAppServer<P = object> {
  service: RemoteAppService<P>;
  app: express.Express;
  port: number | string;
  getServerSideProps?: () => Promise<P>;
  stylesheetPath?: string;
  inlineStyleString?: string;
  bundlePath?: string;
  publicPath?: string;

  constructor(config: {
    service: RemoteAppService<P>;
    port: number | string;
    getServerSideProps?: () => Promise<P>;
    stylesheetPath?: string;
    inlineStyleString?: string;
    bundlePath?: string;
    publicPath?: string;
  }) {
    const app = express();
    this.service = config.service;
    this.app = app;
    this.port = config?.port || PORT;
    this.getServerSideProps = config.getServerSideProps;
    this.stylesheetPath = config.stylesheetPath;
    this.inlineStyleString = config.inlineStyleString;
    this.bundlePath = config.bundlePath;
    this.publicPath = config.publicPath;
    this.setup();

    this.renderToString = this.renderToString.bind(this);
  }

  public async renderToString() {
    const context = this.service;

    if (context.component == null) {
      throw new Error("Component not registered");
    }

    // Fetch data server-side
    const App: RemoteAppComponent<any> = context.component;
    const props = await this.getServerSideProps?.();

    // Render the React component to string
    const appHtml = renderToString(<App {...props} />);

    // Build the complete HTML response
    let html = "";

    // Add CSS link for Tailwind styles
    if (this.stylesheetPath) {
      html += `<link rel="stylesheet" href="${this.stylesheetPath}">`;
    }

    if (this.inlineStyleString) {
      html += `<style>${this.inlineStyleString}</style>`;
    }

    // Add the hydration boundary div with the rendered app
    html += `<div id="${context.id}">`;
    html += appHtml;
    html += `</div>`;

    // Add server-side props for hydration if any needed (i.e. there is a bundlePath)
    if (this.bundlePath) {
      html += `<script>`;
      html += `var REMOTE_APP_SERVICE_PROPS = window.__REMOTE_APP_SERVICE_PROPS || {};`;
      html += `REMOTE_APP_SERVICE_PROPS["${context.id}"] = ${JSON.stringify(props)};`;
      html += `window.__REMOTE_APP_SERVICE_PROPS = REMOTE_APP_SERVICE_PROPS;`;
      html += `</script>`;
      html += `<script src="${this.bundlePath}"></script>`;
    }

    return html;
  }

  private async serve(req: express.Request, res: express.Response) {
    try {
      const context = this.service;

      if (!context.component) {
        res.status(500).end("Component not registered");
        return;
      }

      // Fetch data server-side
      const html = await this.renderToString();

      // Send the response
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
      });
      res.end(html);
    } catch (error) {
      console.error("Error rendering:", error);
      res.status(500).end("Internal Server Error");
    }
  }

  private setup() {
    // Serve static files from the configured public path or default to dist/public
    const staticPath = this.publicPath || path.join(__dirname, "public");
    this.app.use("/public", express.static(staticPath));
    console.log("📁 Static files served from:", staticPath);
    this.app.get("*", this.serve.bind(this));
  }

  public listen(port: number | string = this.port, callback?: () => void) {
    this.app.listen(port, () => {
      console.log(`🚀 Server is running on http://localhost:${port}`);
      console.log("📝 Features:");
      console.log("  • Server-Side Rendering (SSR)");
      console.log("  • Client-side hydration");
      console.log("  • Interactive React components");
      console.log("  • Tailwind CSS integration");

      callback?.();
    });
  }
}
