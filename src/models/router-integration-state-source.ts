import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates if router integration is enabled or disabled on the flow source. */
export const RouterIntegrationStateSource = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type RouterIntegrationStateSource =
  | (typeof RouterIntegrationStateSource)[keyof typeof RouterIntegrationStateSource]
  | (string & {});

export const routerIntegrationStateSourceSchema: EnumSchema<RouterIntegrationStateSource> =
  s.enumOf<RouterIntegrationStateSource>(RouterIntegrationStateSource);
