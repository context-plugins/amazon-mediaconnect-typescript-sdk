import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failoverRouterInputIndexedStreamDetailsSchema,
  type FailoverRouterInputIndexedStreamDetails,
} from "./failover-router-input-indexed-stream-details.js";

export type FailoverRouterInputStreamDetails = {
  sourceIndexZeroStreamDetails: FailoverRouterInputIndexedStreamDetails;
  sourceIndexOneStreamDetails: FailoverRouterInputIndexedStreamDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverRouterInputStreamDetailsSchema: Schema<FailoverRouterInputStreamDetails> =
  s.object<FailoverRouterInputStreamDetails>(
    {
      sourceIndexZeroStreamDetails: failoverRouterInputIndexedStreamDetailsSchema,
      sourceIndexOneStreamDetails: failoverRouterInputIndexedStreamDetailsSchema,
      _keysMap: {
        sourceIndexZeroStreamDetails: "SourceIndexZeroStreamDetails",
        sourceIndexOneStreamDetails: "SourceIndexOneStreamDetails",
      },
    },
    { additionalProperties: s.json() },
  );
