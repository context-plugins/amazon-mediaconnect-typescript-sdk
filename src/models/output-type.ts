import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the router output. */
export const OutputType = {
  Standard: "STANDARD",
  MediaconnectFlow: "MEDIACONNECT_FLOW",
  MedialiveInput: "MEDIALIVE_INPUT",
  SourceEndpoint: "SOURCE_ENDPOINT",
} as const;
export type OutputType = (typeof OutputType)[keyof typeof OutputType] | (string & {});

export const outputTypeSchema: EnumSchema<OutputType> = s.enumOf<OutputType>(OutputType);
