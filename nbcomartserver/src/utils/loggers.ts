import fs from "fs";
import path from "path";

// ================= CONFIG =================
const isLoggingEnabled = process.env.SERVER_LOG_OPEN === "true";

// ================= PATHS =================
const logDir = path.join(process.cwd(), "logs");

const files = {
  request: path.join(logDir, "server.log"),
  error: path.join(logDir, "error.log"),
  crash: path.join(logDir, "crash.log"),
  console: path.join(logDir, "console.log"),
};

// ================= INIT =================
if (isLoggingEnabled && !fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// ================= WRITE HELPERS =================
const write = (file: string, message: string) => {
  if (!isLoggingEnabled) return;

  const timestamp = new Date().toISOString();

  try {
    fs.appendFileSync(file, `${timestamp} - ${message}\n`);
  } catch (err) {
    console.error("Log write failed:", err);
  }
};

// ================= REQUEST LOGGER =================
export const requestLogger = (req: any, res: any, next: any) => {
  if (!isLoggingEnabled) return next();

  const start = Date.now();

  write(
    files.request,
    `REQ ${req.method} ${req.originalUrl} IP:${req.ip} UA:${req.headers["user-agent"]}`
  );

  res.on("finish", () => {
    const duration = Date.now() - start;

    write(
      files.request,
      `RES ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`
    );
  });

  next();
};

// ================= ERROR LOGGER (EXPRESS) =================
export const errorLogger = (err: any, req: any, res: any, next: any) => {
  write(
    files.error,
    `API ERROR ${req.method} ${req.originalUrl} ${err.message}\nSTACK: ${err.stack}`
  );

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Server Error",
  });
};

// ================= CONSOLE OVERRIDE =================
export const initConsoleLogger = () => {
  if (!isLoggingEnabled) return;

  const originalLog = console.log;
  const originalError = console.error;

  console.log = (...args: any[]) => {
    originalLog(...args);
    write(files.console, args.map(String).join(" "));
  };

  console.error = (...args: any[]) => {
    originalError(...args);
    write(files.error, args.map(String).join(" "));
  };
};

// ================= GLOBAL ERROR HANDLING =================
export const initGlobalErrorHandlers = () => {
  if (!isLoggingEnabled) return;

  process.on("uncaughtException", (err: Error) => {
    write(files.crash, `UNCAUGHT EXCEPTION: ${err.message}\n${err.stack}`);
    process.exit(1);
  });

  process.on("unhandledRejection", (reason: any) => {
    write(files.crash, `UNHANDLED REJECTION: ${reason}`);
  });
};