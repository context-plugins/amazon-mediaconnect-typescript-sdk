import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A day of a week when the maintenance will happen. Use
 * Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.
 */
export const MaintenanceDayMaintenance = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
} as const;
export type MaintenanceDayMaintenance =
  | (typeof MaintenanceDayMaintenance)[keyof typeof MaintenanceDayMaintenance]
  | (string & {});

export const maintenanceDayMaintenanceSchema: EnumSchema<MaintenanceDayMaintenance> =
  s.enumOf<MaintenanceDayMaintenance>(MaintenanceDayMaintenance);
