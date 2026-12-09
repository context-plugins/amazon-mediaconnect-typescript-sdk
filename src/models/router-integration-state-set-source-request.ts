import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether to enable or disable router integration when setting a flow source. */
export const RouterIntegrationStateSetSourceRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type RouterIntegrationStateSetSourceRequest =
  | (typeof RouterIntegrationStateSetSourceRequest)[keyof typeof RouterIntegrationStateSetSourceRequest]
  | (string & {});

export const routerIntegrationStateSetSourceRequestSchema: EnumSchema<RouterIntegrationStateSetSourceRequest> =
  s.enumOf<RouterIntegrationStateSetSourceRequest>(RouterIntegrationStateSetSourceRequest);
