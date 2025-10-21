import RemoteAppService from "@repo/react-remote/remote-app-service";
import App from "./components/App";

const DemoRemoteAppService = new RemoteAppService({
  id: "DemoRemoteApp",
  component: App,
});

export default DemoRemoteAppService;
