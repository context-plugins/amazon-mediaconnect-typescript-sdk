import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow when the StartFlow process begins. */
export const StatusStartFlowResponse = {
  Standby: "STANDBY",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Starting: "STARTING",
  Stopping: "STOPPING",
  Error: "ERROR",
} as const;
export type StatusStartFlowResponse =
  | (typeof StatusStartFlowResponse)[keyof typeof StatusStartFlowResponse]
  | (string & {});

export const statusStartFlowResponseSchema: EnumSchema<StatusStartFlowResponse> =
  s.enumOf<StatusStartFlowResponse>(StatusStartFlowResponse);
