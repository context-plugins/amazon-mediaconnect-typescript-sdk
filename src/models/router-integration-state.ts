import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates if router integration is enabled or disabled on the flow output. */
export const RouterIntegrationState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type RouterIntegrationState =
  | (typeof RouterIntegrationState)[keyof typeof RouterIntegrationState]
  | (string & {});

export const routerIntegrationStateSchema: EnumSchema<RouterIntegrationState> =
  s.enumOf<RouterIntegrationState>(RouterIntegrationState);
