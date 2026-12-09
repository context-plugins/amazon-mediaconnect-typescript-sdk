import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of maintenance schedule currently associated with the listed router output. */
export const MaintenanceScheduleTypeListedRouterOutput = {
  Window: "WINDOW",
} as const;
export type MaintenanceScheduleTypeListedRouterOutput =
  | (typeof MaintenanceScheduleTypeListedRouterOutput)[keyof typeof MaintenanceScheduleTypeListedRouterOutput]
  | (string & {});

export const maintenanceScheduleTypeListedRouterOutputSchema: EnumSchema<MaintenanceScheduleTypeListedRouterOutput> =
  s.enumOf<MaintenanceScheduleTypeListedRouterOutput>(MaintenanceScheduleTypeListedRouterOutput);
