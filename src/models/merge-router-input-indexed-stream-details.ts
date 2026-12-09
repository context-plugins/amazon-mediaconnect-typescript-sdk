import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergeRouterInputIndexedStreamDetails = {
  /** The index number (0 or 1) assigned to this source in the merge configuration. */
  sourceIndex: number;
  /** The IP address of the source for this indexed stream in the merge setup. */
  sourceIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeRouterInputIndexedStreamDetailsSchema: Schema<MergeRouterInputIndexedStreamDetails> =
  s.object<MergeRouterInputIndexedStreamDetails>(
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
