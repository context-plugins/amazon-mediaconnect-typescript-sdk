import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether to enable or disable router integration for this flow source. */
export const RouterIntegrationStateV1FlowsSourceRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type RouterIntegrationStateV1FlowsSourceRequest =
  | (typeof RouterIntegrationStateV1FlowsSourceRequest)[keyof typeof RouterIntegrationStateV1FlowsSourceRequest]
  | (string & {});

export const routerIntegrationStateV1FlowsSourceRequestSchema: EnumSchema<RouterIntegrationStateV1FlowsSourceRequest> =
  s.enumOf<RouterIntegrationStateV1FlowsSourceRequest>(RouterIntegrationStateV1FlowsSourceRequest);
