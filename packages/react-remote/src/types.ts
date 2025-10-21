declare global {
  interface Window {
    __REMOTE_APP_SERVICE_PROPS?: Record<string, unknown>;
  }
}

export type RemoteAppComponent<P = {}> = React.FC<P>;
