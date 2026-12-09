import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new state of the bridge. */
export const DesiredState = {
  Active: "ACTIVE",
  Standby: "STANDBY",
  Deleted: "DELETED",
} as const;
export type DesiredState = (typeof DesiredState)[keyof typeof DesiredState] | (string & {});

export const desiredStateSchema: EnumSchema<DesiredState> = s.enumOf<DesiredState>(DesiredState);
