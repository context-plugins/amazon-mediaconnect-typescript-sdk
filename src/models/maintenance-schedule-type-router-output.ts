import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of maintenance schedule currently in effect for this router output. */
export const MaintenanceScheduleTypeRouterOutput = {
  Window: "WINDOW",
} as const;
export type MaintenanceScheduleTypeRouterOutput =
  | (typeof MaintenanceScheduleTypeRouterOutput)[keyof typeof MaintenanceScheduleTypeRouterOutput]
  | (string & {});

export const maintenanceScheduleTypeRouterOutputSchema: EnumSchema<MaintenanceScheduleTypeRouterOutput> =
  s.enumOf<MaintenanceScheduleTypeRouterOutput>(MaintenanceScheduleTypeRouterOutput);
