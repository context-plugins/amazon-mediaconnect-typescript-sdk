import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutputTypeRouterOutputFilter = {
  Standard: "STANDARD",
  MediaconnectFlow: "MEDIACONNECT_FLOW",
  MedialiveInput: "MEDIALIVE_INPUT",
  SourceEndpoint: "SOURCE_ENDPOINT",
} as const;
export type OutputTypeRouterOutputFilter =
  | (typeof OutputTypeRouterOutputFilter)[keyof typeof OutputTypeRouterOutputFilter]
  | (string & {});

export const outputTypeRouterOutputFilterSchema: EnumSchema<OutputTypeRouterOutputFilter> =
  s.enumOf<OutputTypeRouterOutputFilter>(OutputTypeRouterOutputFilter);
