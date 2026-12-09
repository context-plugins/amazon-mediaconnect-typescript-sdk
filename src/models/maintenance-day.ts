import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A day of a week when the maintenance will happen. */
export const MaintenanceDay = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
} as const;
export type MaintenanceDay = (typeof MaintenanceDay)[keyof typeof MaintenanceDay] | (string & {});

export const maintenanceDaySchema: EnumSchema<MaintenanceDay> = s.enumOf<MaintenanceDay>(MaintenanceDay);
