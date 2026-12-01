import { AppConfig } from "../config/config";

export interface HealthResponse {
  status: "pass";
  app_name: string;
  version: string;
  environment: string;
  uptime_seconds: number;
}

export class HealthService {
  private readonly startedAt = Date.now();

  constructor(private readonly config: AppConfig) {}

  getHealth(): HealthResponse {
    return {
      status: "pass",
      app_name: this.config.appName,
      version: this.config.version,
      environment: this.config.environment,
      uptime_seconds: Math.floor((Date.now() - this.startedAt) / 1000),
    };
  }
}
