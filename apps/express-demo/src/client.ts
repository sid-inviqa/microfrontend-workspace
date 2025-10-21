// bundle client side hydration logic for the Express demo app

import RemoteAppClient from "@repo/react-remote/remote-app-client";
import DemoRemoteAppService from "./service";

const remoteAppClient = new RemoteAppClient({
  service: DemoRemoteAppService,
});

remoteAppClient.hydrate();
