import React from "react";

export interface Props {
  posts: Array<{ id: number; title: string; content: string }>;
}

export const App = (props: Props): React.JSX.Element => {
  return (
    <div className="flex items-center justify-center py-4">
      <div className="bg-white rounded-lg shadow-2xl p-12 w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Lambda Demo</h1>
        <p className="text-gray-600 mb-6">
          This is a server-side rendered React component with Tailwind CSS!
        </p>
        <div className="my-4">
          {props.posts.map((post) => (
            <div key={post.id} className="mb-4 p-4 border border-gray-200 rounded">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {post.title}
              </h2>
              <p className="text-gray-700">{post.content}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-gray-100 rounded">
          <p className="text-sm text-gray-700">
            Rendered at:{" "}
            <span className="font-mono">{new Date().toISOString()}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
