import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of maintenance schedule currently associated with the listed router input. */
export const MaintenanceScheduleTypeListedRouterInput = {
  Window: "WINDOW",
} as const;
export type MaintenanceScheduleTypeListedRouterInput =
  | (typeof MaintenanceScheduleTypeListedRouterInput)[keyof typeof MaintenanceScheduleTypeListedRouterInput]
  | (string & {});

export const maintenanceScheduleTypeListedRouterInputSchema: EnumSchema<MaintenanceScheduleTypeListedRouterInput> =
  s.enumOf<MaintenanceScheduleTypeListedRouterInput>(MaintenanceScheduleTypeListedRouterInput);
