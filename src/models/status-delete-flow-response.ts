import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow when the DeleteFlow process begins. */
export const StatusDeleteFlowResponse = {
  Standby: "STANDBY",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Starting: "STARTING",
  Stopping: "STOPPING",
  Error: "ERROR",
} as const;
export type StatusDeleteFlowResponse =
  | (typeof StatusDeleteFlowResponse)[keyof typeof StatusDeleteFlowResponse]
  | (string & {});

export const statusDeleteFlowResponseSchema: EnumSchema<StatusDeleteFlowResponse> =
  s.enumOf<StatusDeleteFlowResponse>(StatusDeleteFlowResponse);
