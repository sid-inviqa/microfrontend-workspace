import { Button } from "@repo/ui/button";
import React from "react";

export interface Props {
  buildDate: string;
}

export const App: React.FC<Props> = (props) => {
  const [count, setCount] = React.useState(0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-4 text-black">Static Bundle Demo</h1>
      <p className="text-black/90 mb-4">
        This is a pre-built static HTML fragment with React hydration!
      </p>
      <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 mb-4">
        <p className="text-black text-lg mb-2">Counter: {count}</p>
        <Button onClick={() => setCount(count + 1)}>Increment</Button>
      </div>
      <div className="text-sm text-black/75">Built at: {props.buildDate}</div>
    </div>
  );
};
