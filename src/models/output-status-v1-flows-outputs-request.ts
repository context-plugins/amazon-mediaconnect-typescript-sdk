import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indication of whether the output should transmit data or not. If you don't specify the
 * outputStatus field in your request, MediaConnect leaves the value unchanged.
 */
export const OutputStatusV1FlowsOutputsRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type OutputStatusV1FlowsOutputsRequest =
  | (typeof OutputStatusV1FlowsOutputsRequest)[keyof typeof OutputStatusV1FlowsOutputsRequest]
  | (string & {});

export const outputStatusV1FlowsOutputsRequestSchema: EnumSchema<OutputStatusV1FlowsOutputsRequest> =
  s.enumOf<OutputStatusV1FlowsOutputsRequest>(OutputStatusV1FlowsOutputsRequest);
