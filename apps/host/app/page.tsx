import RemoteAppHost from "@repo/react-remote/remote-app-host";

export default function Home() {
  return (
    <main className="flex items-center justify-center bg-emerald-800 text-white p-12">
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl font-bold">Host App</h1>
        <RemoteAppHost
          url="http://localhost:3005"
          pathRewriteMap={{
            "/public": "http://localhost:3005/public",
          }}
        />
        <RemoteAppHost url="http://localhost:3010" />
        <div className="mt-8">
          <p className="mb-4 text-lg">This is content from the host app.</p>
          <p className="mb-4 text-lg">
            Pariatur do amet consequat nisi consectetur ad labore incididunt
            nulla aliqua aliqua occaecat nulla. Duis nostrud velit occaecat duis
            consequat nulla eu eiusmod do minim. Consequat velit nostrud Lorem
            qui laborum anim consectetur ut esse. Aliqua elit laborum
            exercitation do mollit proident laboris dolore proident pariatur
            incididunt.
          </p>
          <p className="mb-4 text-lg">
            Dolor elit officia est in labore incididunt aliqua. Commodo magna
            occaecat elit aliquip culpa ea aliquip adipisicing dolore
            reprehenderit elit occaecat aute. Sit amet voluptate deserunt ex qui
            id enim. Consequat do aliqua culpa culpa mollit.
          </p>
        </div>
        <RemoteAppHost
          url="http://localhost:3020"
          pathRewriteMap={{
            "/bundle.js": "http://localhost:3020/bundle.js",
            "/styles.css": "http://localhost:3020/styles.css",
          }}
        />
      </div>
    </main>
  );
}
