import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the SilentAudio metric is enabled or disabled. */
export const StateAwsMediaConnectFlowsApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StateAwsMediaConnectFlowsApi =
  | (typeof StateAwsMediaConnectFlowsApi)[keyof typeof StateAwsMediaConnectFlowsApi]
  | (string & {});

export const stateAwsMediaConnectFlowsApiSchema: EnumSchema<StateAwsMediaConnectFlowsApi> =
  s.enumOf<StateAwsMediaConnectFlowsApi>(StateAwsMediaConnectFlowsApi);
