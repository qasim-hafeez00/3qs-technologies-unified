import { createServer as createViteServer } from "vite";
import { Server } from "http";
import path from "path";
import express from "express";

export async function setupVite(app: any, server: Server) {
  const clientPath = path.join(process.cwd(), "client");
  console.log(`Setting up Vite with client path: ${clientPath}`);

  const vite = await createViteServer({
    server: {
      middlewareMode: true,
      allowedHosts: true,
      proxy: {
        // Proxy WordPress REST for local dev to avoid CORS
        // Maps /wp-json/* -> https://3qstechnologies.com/blogs/wp-json/*
        '/wp-json': {
          target: 'https://3qstechnologies.com',
          changeOrigin: true,
          secure: true,
          rewrite: (path: string) => path.replace(/^\/wp-json/, '/blogs/wp-json'),
        },
      },
    },
    appType: "spa",
    root: clientPath,
    resolve: {
      alias: {
        "@": path.join(clientPath, "src"),
        "@shared": path.join(process.cwd(), "shared"),
        "@assets": path.join(clientPath, "public"),
      },
    },
  });

  app.use(vite.middlewares);

  return vite;
}

export function serveStatic(app: any) {
  const distPath = path.join(process.cwd(), "dist", "public");
  console.log(`Setting up static serving from: ${distPath}`);

  app.use(express.static(distPath));

  app.get("*", (req: any, res: any) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

export function log(message: string) {
  console.log(`[${new Date().toISOString()}] ${message}`);
}
