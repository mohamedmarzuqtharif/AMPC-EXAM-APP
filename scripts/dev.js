import net from "net";
import path from "path";
import { spawn } from "child_process";
import { fileURLToPath } from "url";

function findFreePort(startPort) {
  return new Promise((resolve, reject) => {
    const server = net.createServer();

    server.unref();
    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        resolve(findFreePort(startPort + 1));
        return;
      }

      reject(error);
    });

    server.listen(startPort, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

function terminate(child) {
  if (!child || child.killed) {
    return;
  }

  child.kill("SIGINT");
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const viteBin = path.join(__dirname, "..", "node_modules", "vite", "bin", "vite.js");
const backendPort = await findFreePort(Number(process.env.PORT || 5000));
const apiTarget = `http://localhost:${backendPort}`;

console.log(`[ExamPrep Pro] Backend will use ${apiTarget}`);

const serverProcess = spawn(process.execPath, ["--watch", "server/index.js"], {
  stdio: "inherit",
  env: {
    ...process.env,
    PORT: String(backendPort)
  }
});

const clientProcess = spawn(process.execPath, [viteBin], {
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_API_TARGET: apiTarget
  }
});

const shutdown = () => {
  terminate(serverProcess);
  terminate(clientProcess);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

serverProcess.on("exit", (code) => {
  if (code && code !== 0) {
    process.exitCode = code;
    terminate(clientProcess);
  }
});

clientProcess.on("exit", (code) => {
  if (code && code !== 0) {
    process.exitCode = code;
    terminate(serverProcess);
  }
});
