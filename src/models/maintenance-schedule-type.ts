import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of maintenance schedule currently in effect for this router input. */
export const MaintenanceScheduleType = {
  Window: "WINDOW",
} as const;
export type MaintenanceScheduleType =
  | (typeof MaintenanceScheduleType)[keyof typeof MaintenanceScheduleType]
  | (string & {});

export const maintenanceScheduleTypeSchema: EnumSchema<MaintenanceScheduleType> =
  s.enumOf<MaintenanceScheduleType>(MaintenanceScheduleType);
