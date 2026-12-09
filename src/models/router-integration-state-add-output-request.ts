import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether to enable or disable router integration when creating a new flow output. */
export const RouterIntegrationStateAddOutputRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type RouterIntegrationStateAddOutputRequest =
  | (typeof RouterIntegrationStateAddOutputRequest)[keyof typeof RouterIntegrationStateAddOutputRequest]
  | (string & {});

export const routerIntegrationStateAddOutputRequestSchema: EnumSchema<RouterIntegrationStateAddOutputRequest> =
  s.enumOf<RouterIntegrationStateAddOutputRequest>(RouterIntegrationStateAddOutputRequest);
