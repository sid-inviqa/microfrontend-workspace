import RemoteAppServer from '@repo/react-remote/remote-app-server';
import DemoRemoteAppService from './service';
import path from 'path';

const port = process.env.PORT || 3005;

// In development (ts-node-dev), __dirname points to src, so we go up one level to reach dist/public
// In production (after build), __dirname points to dist, so we just use 'public'
const publicPath = path.join(__dirname, '..', 'dist', 'public');

const remoteAppServer = new RemoteAppServer({
  service: DemoRemoteAppService,
  port,
  stylesheetPath: '/public/styles.css',
  bundlePath: '/public/bundle.js',
  publicPath: publicPath,
});

remoteAppServer.listen(port, () => {
  console.log(`Express server listening at http://localhost:${port}`);
});
