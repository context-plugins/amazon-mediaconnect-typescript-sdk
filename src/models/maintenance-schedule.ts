import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  windowMaintenanceScheduleSchema,
  type WindowMaintenanceSchedule,
} from "./window-maintenance-schedule.js";

/** Exactly one member is set. */
export type MaintenanceSchedule = {
  window?: WindowMaintenanceSchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceScheduleSchema: Schema<MaintenanceSchedule> = s.object<MaintenanceSchedule>(
  {
    window: s.optional(s.lazy(() => windowMaintenanceScheduleSchema)),
    _keysMap: {
      window: "Window",
    },
  },
  { additionalProperties: s.json() },
);
