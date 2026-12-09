import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the flow. */
export const Status = {
  Standby: "STANDBY",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Starting: "STARTING",
  Stopping: "STOPPING",
  Error: "ERROR",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
