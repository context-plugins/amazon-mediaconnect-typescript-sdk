import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines the processing capacity and feature set of the flow. Set this optional parameter to
 * LARGE if you want to enable NDI sources or outputs on the flow.
 */
export const FlowSizeV1FlowsRequest = {
  Medium: "MEDIUM",
  Large: "LARGE",
  Large4X: "LARGE_4X",
} as const;
export type FlowSizeV1FlowsRequest =
  | (typeof FlowSizeV1FlowsRequest)[keyof typeof FlowSizeV1FlowsRequest]
  | (string & {});

export const flowSizeV1FlowsRequestSchema: EnumSchema<FlowSizeV1FlowsRequest> =
  s.enumOf<FlowSizeV1FlowsRequest>(FlowSizeV1FlowsRequest);
