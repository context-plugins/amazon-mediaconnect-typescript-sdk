import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mergeRouterInputIndexedStreamDetailsSchema,
  type MergeRouterInputIndexedStreamDetails,
} from "./merge-router-input-indexed-stream-details.js";

export type MergeRouterInputStreamDetails = {
  sourceIndexZeroStreamDetails: MergeRouterInputIndexedStreamDetails;
  sourceIndexOneStreamDetails: MergeRouterInputIndexedStreamDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeRouterInputStreamDetailsSchema: Schema<MergeRouterInputStreamDetails> =
  s.object<MergeRouterInputStreamDetails>(
    {
      sourceIndexZeroStreamDetails: mergeRouterInputIndexedStreamDetailsSchema,
      sourceIndexOneStreamDetails: mergeRouterInputIndexedStreamDetailsSchema,
      _keysMap: {
        sourceIndexZeroStreamDetails: "SourceIndexZeroStreamDetails",
        sourceIndexOneStreamDetails: "SourceIndexOneStreamDetails",
      },
    },
    { additionalProperties: s.json() },
  );
