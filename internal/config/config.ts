import dotenv from "dotenv";

dotenv.config();

export interface AppConfig {
  appName: string;
  environment: string;
  version: string;
  httpPort: number;
}

export function loadConfig(): AppConfig {
  const httpPort = Number(process.env.HTTP_PORT ?? 8080);

  if (!Number.isInteger(httpPort) || httpPort < 1 || httpPort > 65535) {
    throw new Error("HTTP_PORT must be an integer between 1 and 65535");
  }

  return {
    appName: process.env.APP_NAME ?? "Digital Goods Marketplace API",
    environment: process.env.APP_ENV ?? "development",
    version: process.env.APP_VERSION ?? "1.0.0",
    httpPort,
  };
}
