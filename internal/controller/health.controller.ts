import { Request, Response } from "express";
import { HealthService } from "../service/health.service";

export function createHealthController(healthService: HealthService) {
  return (_req: Request, res: Response): void => {
    res.status(200).json(healthService.getHealth());
  };
}
