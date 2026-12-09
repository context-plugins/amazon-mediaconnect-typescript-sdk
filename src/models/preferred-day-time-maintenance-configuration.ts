import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daySchema, type Day } from "./day.js";

export type PreferredDayTimeMaintenanceConfiguration = {
  /** The preferred day for maintenance operations. */
  day: Day;
  /** The preferred time for maintenance operations. */
  time: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preferredDayTimeMaintenanceConfigurationSchema: Schema<PreferredDayTimeMaintenanceConfiguration> =
  s.object<PreferredDayTimeMaintenanceConfiguration>(
    {
      day: daySchema,
      time: s.string(),
      _keysMap: {
        day: "Day",
        time: "Time",
      },
    },
    { additionalProperties: s.json() },
  );
