import RemoteAppClient from '@repo/react-remote/remote-app-client';
import staticBundleService from './service';

const remoteAppClient = new RemoteAppClient({
  service: staticBundleService,
});

remoteAppClient.hydrate();
