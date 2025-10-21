import { RemoteAppComponent } from "./types";

export default class RemoteAppService<P = object> {
  id: string;
  component: RemoteAppComponent<P> | null = null;

  constructor(config: { id: string, component: RemoteAppComponent<P> | null }) {
    this.id = config.id;
    this.component = config.component;
  }

  getId() {
    return this.id;
  }
}
