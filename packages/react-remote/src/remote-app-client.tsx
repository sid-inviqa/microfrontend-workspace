import { hydrateRoot } from "react-dom/client";
import RemoteAppService from "./remote-app-service";

export default class RemoteAppClient<P extends object = object> {
  service: RemoteAppService<P>;

  constructor({ service }: { service: RemoteAppService<P> }) {
    this.service = service;
  }

  hydrate() {
    const container = document.getElementById(this.service.id);
    if (this.service.component && container && typeof window !== "undefined") {
      const App = this.service.component;
      hydrateRoot(
        container,
        <App
          {...((window.__REMOTE_APP_SERVICE_PROPS?.[this.service.id] ||
            {}) as P)}
        />
      );
      console.log("✅ Client-side hydration completed");
      console.log("🎉 Interactive features are now available!");
    } else {
      console.error("❌ Root container not found");
    }
  }
}
