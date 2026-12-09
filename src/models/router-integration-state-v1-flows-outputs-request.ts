import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether to enable or disable router integration for this flow output. */
export const RouterIntegrationStateV1FlowsOutputsRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type RouterIntegrationStateV1FlowsOutputsRequest =
  | (typeof RouterIntegrationStateV1FlowsOutputsRequest)[keyof typeof RouterIntegrationStateV1FlowsOutputsRequest]
  | (string & {});

export const routerIntegrationStateV1FlowsOutputsRequestSchema: EnumSchema<RouterIntegrationStateV1FlowsOutputsRequest> =
  s.enumOf<RouterIntegrationStateV1FlowsOutputsRequest>(RouterIntegrationStateV1FlowsOutputsRequest);
