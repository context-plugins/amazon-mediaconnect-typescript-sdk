import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  standardRouterOutputStreamDetailsSchema,
  type StandardRouterOutputStreamDetails,
} from "./standard-router-output-stream-details.js";

/** Exactly one member is set. */
export type RouterOutputStreamDetails = {
  standard?: StandardRouterOutputStreamDetails;
  mediaConnectFlow?: Record<string, unknown>;
  mediaLiveInput?: Record<string, unknown>;
  sourceEndpoint?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputStreamDetailsSchema: Schema<RouterOutputStreamDetails> =
  s.object<RouterOutputStreamDetails>(
    {
      standard: s.optional(s.lazy(() => standardRouterOutputStreamDetailsSchema)),
      mediaConnectFlow: s.optional(s.record(s.string(), s.unknown())),
      mediaLiveInput: s.optional(s.record(s.string(), s.unknown())),
      sourceEndpoint: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        standard: "Standard",
        mediaConnectFlow: "MediaConnectFlow",
        mediaLiveInput: "MediaLiveInput",
        sourceEndpoint: "SourceEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
