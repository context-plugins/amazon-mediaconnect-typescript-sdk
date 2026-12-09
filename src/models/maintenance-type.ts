import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of maintenance configuration applied to this router input. */
export const MaintenanceType = {
  PreferredDayTime: "PREFERRED_DAY_TIME",
  Default: "DEFAULT",
} as const;
export type MaintenanceType = (typeof MaintenanceType)[keyof typeof MaintenanceType] | (string & {});

export const maintenanceTypeSchema: EnumSchema<MaintenanceType> = s.enumOf<MaintenanceType>(MaintenanceType);
