import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WindowMaintenanceSchedule = {
  /** The start time of the maintenance window. */
  start: string;
  /** The end time of the maintenance window. */
  end: string;
  /** The date and time when the maintenance window is scheduled to occur. */
  scheduledTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const windowMaintenanceScheduleSchema: Schema<WindowMaintenanceSchedule> =
  s.object<WindowMaintenanceSchedule>(
    {
      start: s.string(),
      end: s.string(),
      scheduledTime: s.string(),
      _keysMap: {
        start: "Start",
        end: "End",
        scheduledTime: "ScheduledTime",
      },
    },
    { additionalProperties: s.json() },
  );
