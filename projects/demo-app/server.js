const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "HomeLab Operations Platform reference workload is running",
    status: "success",
    environment: process.env.APP_ENV || "local",
    version: "1.0.0"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.get("/version", (req, res) => {
  res.json({
    app: "homelab-demo-app",
    version: "1.0.0"
  });
});


app.get("/demo", (req, res) => res.type("html").send(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HomeLab reference workload</title><style>body{background:#101416;color:#edf4e5;margin:0;padding:clamp(24px,6vw,80px);font:16px/1.7 system-ui}main{max-width:1000px;margin:auto}small{color:#c2f36b}h1{font-size:clamp(32px,5vw,54px)}pre{background:#192124;padding:24px;border-radius:12px;white-space:pre-wrap}button{padding:12px 22px;border:0;border-radius:6px;background:#c2f36b;cursor:pointer}</style><main><small>HomeLab Operations Platform · Live reference service</small><h1>A workload you can verify.</h1><p>This is the repository’s Node.js reference application running in Docker. The full Kubernetes homelab is described in its infrastructure source.</p><button id="refresh">Refresh responses</button><h2>Application response</h2><pre id="app">Loading…</pre><h2>Health response</h2><pre id="health">Loading…</pre></main><script>async function refresh(){for(const [id,url] of [['app','/'],['health','/health']]){try{const r=await fetch(url);document.getElementById(id).textContent=JSON.stringify(await r.json(),null,2)}catch(e){document.getElementById(id).textContent='Service unavailable'}}}document.getElementById('refresh').addEventListener('click',refresh);refresh();</script></html>`));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Demo app running on port ${PORT}`);
});
