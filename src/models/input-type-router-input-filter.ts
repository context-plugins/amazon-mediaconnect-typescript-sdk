import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InputTypeRouterInputFilter = {
  Standard: "STANDARD",
  Failover: "FAILOVER",
  Merge: "MERGE",
  MediaconnectFlow: "MEDIACONNECT_FLOW",
  MedialiveChannel: "MEDIALIVE_CHANNEL",
  DestinationEndpoint: "DESTINATION_ENDPOINT",
} as const;
export type InputTypeRouterInputFilter =
  | (typeof InputTypeRouterInputFilter)[keyof typeof InputTypeRouterInputFilter]
  | (string & {});

export const inputTypeRouterInputFilterSchema: EnumSchema<InputTypeRouterInputFilter> =
  s.enumOf<InputTypeRouterInputFilter>(InputTypeRouterInputFilter);
