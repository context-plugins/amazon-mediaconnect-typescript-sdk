import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maintenanceDaySchema, type MaintenanceDay } from "./maintenance-day.js";

export type AddMaintenance = {
  /** A day of a week when the maintenance will happen. */
  maintenanceDay: MaintenanceDay;
  /**
   * UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00.
   * Example: 13:00. The default value is 02:00.
   */
  maintenanceStartHour: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addMaintenanceSchema: Schema<AddMaintenance> = s.object<AddMaintenance>(
  {
    maintenanceDay: maintenanceDaySchema,
    maintenanceStartHour: s.string(),
    _keysMap: {
      maintenanceDay: "MaintenanceDay",
      maintenanceStartHour: "MaintenanceStartHour",
    },
  },
  { additionalProperties: s.json() },
);
