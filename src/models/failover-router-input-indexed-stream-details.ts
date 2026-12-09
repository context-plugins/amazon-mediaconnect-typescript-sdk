import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailoverRouterInputIndexedStreamDetails = {
  /** The index number (0 or 1) assigned to this source in the failover configuration. */
  sourceIndex: number;
  /** The IP address of the source for this indexed stream. */
  sourceIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverRouterInputIndexedStreamDetailsSchema: Schema<FailoverRouterInputIndexedStreamDetails> =
  s.object<FailoverRouterInputIndexedStreamDetails>(
    {
      sourceIndex: s.int(),
      sourceIpAddress: s.optional(s.string()),
      _keysMap: {
        sourceIndex: "SourceIndex",
        sourceIpAddress: "SourceIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
