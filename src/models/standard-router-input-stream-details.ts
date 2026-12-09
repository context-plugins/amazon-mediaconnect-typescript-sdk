import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StandardRouterInputStreamDetails = {
  /** The source IP address for the standard router input stream. */
  sourceIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardRouterInputStreamDetailsSchema: Schema<StandardRouterInputStreamDetails> =
  s.object<StandardRouterInputStreamDetails>(
    {
      sourceIpAddress: s.optional(s.string()),
      _keysMap: {
        sourceIpAddress: "SourceIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
