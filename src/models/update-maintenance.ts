import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceDaySchema, type MaintenanceDay } from "./maintenance-day.js";

export type UpdateMaintenance = {
  /** A day of a week when the maintenance will happen. */
  maintenanceDay?: MaintenanceDay;
  /**
   * A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format.
   * Example: 2021-01-30.
   */
  maintenanceScheduledDate?: string;
  /**
   * UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00.
   * Example: 13:00. The default value is 02:00.
   */
  maintenanceStartHour?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMaintenanceSchema: Schema<UpdateMaintenance> = s.object<UpdateMaintenance>(
  {
    maintenanceDay: s.optional(s.lazy(() => maintenanceDaySchema)),
    maintenanceScheduledDate: s.optional(s.string()),
    maintenanceStartHour: s.optional(s.string()),
    _keysMap: {
      maintenanceDay: "MaintenanceDay",
      maintenanceScheduledDate: "MaintenanceScheduledDate",
      maintenanceStartHour: "MaintenanceStartHour",
    },
  },
  { additionalProperties: s.json() },
);
