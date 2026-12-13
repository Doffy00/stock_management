const root = new URL(".", import.meta.url);
const contentTypes: Record<string, string> = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
};

// Leave the port unset so Deno Deploy can provide its assigned listener.
Deno.serve(async (request) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", { status: 405 });
  }

  const pathname = decodeURIComponent(new URL(request.url).pathname);
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  // Only serve files from this demo's top level; unknown paths get the app shell
  // so a static host can still load the demo from a nested published URL.
  const safePath = relativePath.includes("..") || relativePath.includes("\\")
    ? ""
    : relativePath;
  const candidates = safePath ? [safePath] : [];

  for (const file of candidates) {
    try {
      const data = await Deno.readFile(new URL(file, root));
      const ext = file.split(".").pop()?.toLowerCase() ?? "";
      return new Response(request.method === "HEAD" ? null : data, {
        headers: { "content-type": contentTypes[ext] ?? "application/octet-stream" },
      });
    } catch {
      // Try the app shell for a client-side published route below.
    }
  }

  if (!safePath || !safePath.includes(".")) {
    const data = await Deno.readFile(new URL("index.html", root));
    return new Response(request.method === "HEAD" ? null : data, {
      headers: { "content-type": contentTypes.html },
    });
  }
  return new Response("Not found", { status: 404 });
});

