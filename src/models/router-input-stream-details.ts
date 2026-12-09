import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failoverRouterInputStreamDetailsSchema,
  type FailoverRouterInputStreamDetails,
} from "./failover-router-input-stream-details.js";
import {
  mergeRouterInputStreamDetailsSchema,
  type MergeRouterInputStreamDetails,
} from "./merge-router-input-stream-details.js";
import {
  standardRouterInputStreamDetailsSchema,
  type StandardRouterInputStreamDetails,
} from "./standard-router-input-stream-details.js";

/** Exactly one member is set. */
export type RouterInputStreamDetails = {
  destinationEndpoint?: Record<string, unknown>;
  standard?: StandardRouterInputStreamDetails;
  mediaLiveChannel?: Record<string, unknown>;
  failover?: FailoverRouterInputStreamDetails;
  mediaConnectFlow?: Record<string, unknown>;
  merge?: MergeRouterInputStreamDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputStreamDetailsSchema: Schema<RouterInputStreamDetails> =
  s.object<RouterInputStreamDetails>(
    {
      destinationEndpoint: s.optional(s.record(s.string(), s.unknown())),
      standard: s.optional(s.lazy(() => standardRouterInputStreamDetailsSchema)),
      mediaLiveChannel: s.optional(s.record(s.string(), s.unknown())),
      failover: s.optional(s.lazy(() => failoverRouterInputStreamDetailsSchema)),
      mediaConnectFlow: s.optional(s.record(s.string(), s.unknown())),
      merge: s.optional(s.lazy(() => mergeRouterInputStreamDetailsSchema)),
      _keysMap: {
        destinationEndpoint: "DestinationEndpoint",
        standard: "Standard",
        mediaLiveChannel: "MediaLiveChannel",
        failover: "Failover",
        mediaConnectFlow: "MediaConnectFlow",
        merge: "Merge",
      },
    },
    { additionalProperties: s.json() },
  );
