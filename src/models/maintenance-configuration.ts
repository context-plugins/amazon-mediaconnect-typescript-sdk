import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  preferredDayTimeMaintenanceConfigurationSchema,
  type PreferredDayTimeMaintenanceConfiguration,
} from "./preferred-day-time-maintenance-configuration.js";

/** Exactly one member is set. */
export type MaintenanceConfiguration = {
  preferredDayTime?: PreferredDayTimeMaintenanceConfiguration;
  default?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceConfigurationSchema: Schema<MaintenanceConfiguration> =
  s.object<MaintenanceConfiguration>(
    {
      preferredDayTime: s.optional(s.lazy(() => preferredDayTimeMaintenanceConfigurationSchema)),
      default: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        preferredDayTime: "PreferredDayTime",
        default: "Default",
      },
    },
    { additionalProperties: s.json() },
  );
