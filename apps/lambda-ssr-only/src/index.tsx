import { App, Props } from "./App";
import * as fs from "fs";
import * as path from "path";
import RemoteAppService from "@repo/react-remote/remote-app-service";
import RemoteAppServer from "@repo/react-remote/remote-app-server";
import { fetchServerSideData } from "./fetch-server-side-data";

// In development (ts-node-dev), __dirname points to src, so we go up one level to reach dist/public
// In production (after build), __dirname points to dist, so we use 'public'
const isDevelopment = __dirname.includes('/src');
const cssPath = isDevelopment 
  ? path.join(__dirname, "..", "dist", "public", "styles.css")
  : path.join(__dirname, "public", "styles.css");

const css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf-8") : "";

const remoteAppService = new RemoteAppService<Props>({
  id: "lambda-demo-app",
  component: App,
});

const remoteAppServer = new RemoteAppServer({
  service: remoteAppService,
  getServerSideProps: fetchServerSideData,
  port: 3010,
  inlineStyleString: css,
});

// Lambda handler function
export const handler = async (event: any, context: any) => {
  try {
    // Read the bundled CSS

    // Render the React component to string
    const appHtml = await remoteAppServer.renderToString();

    // Create the full HTML document
    const html = appHtml.trim();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "text/html",
      },
      body: html,
    };
  } catch (error) {
    console.error("Error rendering:", error);
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "text/plain",
      },
      body: "Internal Server Error",
    };
  }
};

// For local development with ts-node-dev
if (require.main === module) {
  const port = 3010;
  console.log(`🚀 Lambda demo starting HTTP server for local testing...`);
  console.log(`📍 In production, this would be deployed as a Lambda function.`);
  
  remoteAppServer.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`);
    console.log(`💡 This simulates the Lambda handler response in a browser`);
  });
}
