import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow when the StopFlow process begins. */
export const StatusStopFlowResponse = {
  Standby: "STANDBY",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Starting: "STARTING",
  Stopping: "STOPPING",
  Error: "ERROR",
} as const;
export type StatusStopFlowResponse =
  | (typeof StatusStopFlowResponse)[keyof typeof StatusStopFlowResponse]
  | (string & {});

export const statusStopFlowResponseSchema: EnumSchema<StatusStopFlowResponse> =
  s.enumOf<StatusStopFlowResponse>(StatusStopFlowResponse);
