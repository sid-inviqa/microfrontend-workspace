// Entry app component for the Express demo app
// this is the example remote app that would be served by RemoteAppServer
// and hydrated on the client by RemoteAppClient
// and used in the main host app

import { Button } from "@repo/ui/button";
import React from "react";

const App: React.FC = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold mb-4">Express Demo Remote App</h1>
      <p className="text-lg mb-4">
        This is a remote app served by the RemoteAppServer.
      </p>
      <Button
        type="button"
        onClick={() => setCount(count + 1)}
      >
        Increment Count
      </Button>
      <p className="mt-4">Current Count: {count}</p>
    </div>
  );
};

export default App;
