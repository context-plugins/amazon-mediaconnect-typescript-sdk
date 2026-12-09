import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of maintenance configuration applied to this router output. */
export const MaintenanceTypeRouterOutput = {
  PreferredDayTime: "PREFERRED_DAY_TIME",
  Default: "DEFAULT",
} as const;
export type MaintenanceTypeRouterOutput =
  | (typeof MaintenanceTypeRouterOutput)[keyof typeof MaintenanceTypeRouterOutput]
  | (string & {});

export const maintenanceTypeRouterOutputSchema: EnumSchema<MaintenanceTypeRouterOutput> =
  s.enumOf<MaintenanceTypeRouterOutput>(MaintenanceTypeRouterOutput);
