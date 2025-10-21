
export interface Props {
  url: string;
  pathRewriteMap?: Record<string, string>;
}

function clearHTML(html: string): string {
  // Simple function to clear out unwanted html document parts to embed fragment correctly
  return html
    .replace(/<!DOCTYPE html>/gi, "")
    .replace(/<html[^>]*>/gi, "")
    .replace(/<\/html>/gi, "")
    .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, "")
    .replace(/<body[^>]*>/gi, "")
    .replace(/<\/body>/gi, "")
    // we also want to remove any doc title tags that are not inside an svg
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, "")
}

export async function RemoteAppHost({ url, pathRewriteMap }: Props) {
  try {
    console.log("SERVER SIDE: Fetching remote fragment from:", url);
    
    // This cache: "no-store" ensures we always fetch fresh data. We might want to adjust this based on use case.
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      return (
        <div style={{ color: "red" }}>Error: Failed to fetch: {res.status}</div>
      );
    }

    let html = await res.text();

    // Here we would want to replace remote (relative) paths with absolute ones.
    if (pathRewriteMap) {
      for (const [originalPath, replacePath] of Object.entries(pathRewriteMap)) {
        html = html.replaceAll(originalPath, replacePath);
      }
    }

    html = clearHTML(html);

    return (
      <>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </>
    );
  } catch (err: unknown) {
    return (
      <div style={{ color: "red" }}>
        Error: {(err as Error).message || String(err)}
      </div>
    );
  }
}

export default RemoteAppHost;
