import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maintenanceDayMaintenanceSchema,
  type MaintenanceDayMaintenance,
} from "./maintenance-day-maintenance.js";

export type Maintenance = {
  /**
   * A day of a week when the maintenance will happen. Use
   * Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.
   */
  maintenanceDay?: MaintenanceDayMaintenance;
  /**
   * The Maintenance has to be performed before this deadline in ISO UTC format. Example:
   * 2021-01-30T08:30:00Z.
   */
  maintenanceDeadline?: string;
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

export const maintenanceSchema: Schema<Maintenance> = s.object<Maintenance>(
  {
    maintenanceDay: s.optional(s.lazy(() => maintenanceDayMaintenanceSchema)),
    maintenanceDeadline: s.optional(s.string()),
    maintenanceScheduledDate: s.optional(s.string()),
    maintenanceStartHour: s.optional(s.string()),
    _keysMap: {
      maintenanceDay: "MaintenanceDay",
      maintenanceDeadline: "MaintenanceDeadline",
      maintenanceScheduledDate: "MaintenanceScheduledDate",
      maintenanceStartHour: "MaintenanceStartHour",
    },
  },
  { additionalProperties: s.json() },
);
