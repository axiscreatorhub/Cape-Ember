const { createProxyMiddleware } = require("http-proxy-middleware");

// In the v0 preview only one port is exposed, so the React dev server proxies
// API traffic to the local FastAPI backend running on port 8001.
module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: "http://127.0.0.1:8001",
      changeOrigin: true,
    })
  );
};
