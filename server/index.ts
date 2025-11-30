import "dotenv/config";
import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import path from "path";

// Set NODE_ENV for development if not set
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = "development";
}

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const requestPath = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (requestPath.startsWith("/api")) {
      let logLine = `${req.method} ${requestPath} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  log(`NODE_ENV: ${process.env.NODE_ENV}`);
  if (process.env.NODE_ENV === "development") {
    log("Setting up Vite for development mode");
    try {
      await setupVite(app, server);
      log("Vite setup completed successfully");
    } catch (error) {
      log(`Vite setup failed: ${error}`);
             // Fallback to serving static files even in development if Vite fails
       app.use((req, res) => {
         log(`Fallback: Serving index.html for path: ${req.path}`);
         const indexPath = path.join(process.cwd(), "client", "index.html");
         log(`Fallback index path: ${indexPath}`);
         res.sendFile(indexPath);
       });
      return;
    }
    // Add catch-all route for client-side routing in development
    app.use((req, res) => {
      log(`Serving index.html for path: ${req.path}`);
      const indexPath = path.join(process.cwd(), "client", "index.html");
      log(`Index path: ${indexPath}`);
      res.sendFile(indexPath);
    });
  } else {
    log("Setting up static file serving for production mode");
    serveStatic(app);
  }

  // Prefer port 5000; allow override via PORT for local dev fallback if in use
  const preferredPort = 5000;
  const envPort = Number(process.env.PORT) || preferredPort;

  function startOnPort(portToUse: number) {
    server.listen({
      port: portToUse,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      log(`serving on port ${portToUse}`);
    }).on("error", (err: any) => {
      if (err && err.code === "EADDRINUSE") {
        if (process.env.NODE_ENV === "development" && portToUse === preferredPort) {
          const fallback = envPort !== preferredPort ? envPort : 5001;
          log(`Port ${portToUse} in use. Falling back to ${fallback} for development.`);
          startOnPort(fallback);
        } else {
          throw err;
        }
      } else {
        throw err;
      }
    });
  }

  startOnPort(envPort);
})();
