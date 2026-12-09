import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the router input. */
export const InputType = {
  Standard: "STANDARD",
  Failover: "FAILOVER",
  Merge: "MERGE",
  MediaconnectFlow: "MEDIACONNECT_FLOW",
  MedialiveChannel: "MEDIALIVE_CHANNEL",
  DestinationEndpoint: "DESTINATION_ENDPOINT",
} as const;
export type InputType = (typeof InputType)[keyof typeof InputType] | (string & {});

export const inputTypeSchema: EnumSchema<InputType> = s.enumOf<InputType>(InputType);
