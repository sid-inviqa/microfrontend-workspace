import RemoteAppService from "@repo/react-remote/remote-app-service";
import { App } from "./App";

// Create a service for the static bundle app
const staticBundleService = new RemoteAppService({
  id: 'static-bundle-app',
  component: App,
});

export default staticBundleService
