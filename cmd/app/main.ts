import express from "express";
import { loadConfig } from "../../internal/config/config";
import { createHealthController } from "../../internal/controller/health.controller";
import { HealthService } from "../../internal/service/health.service";

const config = loadConfig();
const app = express();

app.use(express.json());

const healthService = new HealthService(config);
const healthController = createHealthController(healthService);

app.get("/api/v1/health", healthController);

app.listen(config.httpPort, () => {
  console.log(`${config.appName} is running on port ${config.httpPort}`);
});
