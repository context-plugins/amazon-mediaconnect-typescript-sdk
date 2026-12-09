import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourcePriority = {
  /** The name of the source you choose as the primary source for this flow. */
  primarySource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourcePrioritySchema: Schema<SourcePriority> = s.object<SourcePriority>(
  {
    primarySource: s.optional(s.string()),
    _keysMap: {
      primarySource: "PrimarySource",
    },
  },
  { additionalProperties: s.json() },
);
