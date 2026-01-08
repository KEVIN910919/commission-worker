export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    /* ===== Discord Interaction 之後會放這 ===== */

    /* ===== 前端 API Proxy ===== */
    if (url.pathname.startsWith("/api/")) {
      const target = env.API_BASE + url.pathname.replace("/api", "");

      const res = await fetch(target, {
        method: req.method,
        headers: {
          "Content-Type": "application/json",
          "X-Worker-Token": env.WORKER_TOKEN
        },
        body: req.method === "GET" ? null : await req.text()
      });

      return new Response(res.body, {
        status: res.status,
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response("Worker alive");
  }
};
