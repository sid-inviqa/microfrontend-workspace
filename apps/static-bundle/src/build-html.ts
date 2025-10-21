import * as fs from 'fs';
import * as path from 'path';
import RemoteAppServer from '@repo/react-remote/remote-app-server';
import staticBundleService from './service';
import fetchServerSideProps from './fetch-server-side-props';

// Read the generated CSS
// const cssPath = path.join(__dirname, '..', 'dist', 'styles.css');
// const css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf-8') : '';

// Create a server instance (just for rendering, not for listening)
const remoteAppServer = new RemoteAppServer({
  service: staticBundleService,
  port: 3020,
  getServerSideProps: fetchServerSideProps,
  stylesheetPath: '/styles.css',
  bundlePath: "/bundle.js",
});

// Generate the static HTML
async function buildStaticBundle() {
  try {
    // Render the app to HTML string
    const appHtml = await remoteAppServer.renderToString();

    // Ensure dist directory exists
    const distDir = path.join(__dirname, '..', 'dist');
    if (!fs.existsSync(distDir)) {
      fs.mkdirSync(distDir, { recursive: true });
    }

    // Write the full page (for local testing)
    fs.writeFileSync(path.join(distDir, 'index.html'), appHtml);
    console.log('✅ Generated index.html');

    console.log('\n📦 Static bundle ready for deployment!');
    console.log(`📁 Output directory: ${distDir}`);
  } catch (error) {
    console.error('❌ Error building static bundle:', error);
    process.exit(1);
  }
}

// Run the build
buildStaticBundle();
