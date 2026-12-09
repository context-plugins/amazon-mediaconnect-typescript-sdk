import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerInputMessageSchema, type RouterInputMessage } from "./router-input-message.js";
import { routerInputMetadataSchema, type RouterInputMetadata } from "./router-input-metadata.js";

export type RouterInputSourceMetadataDetails = {
  /** Collection of metadata messages associated with the router input source. */
  sourceMetadataMessages: RouterInputMessage[];
  /** The timestamp when the metadata was last updated. */
  timestamp: string;
  /** Exactly one member is set. */
  routerInputMetadata?: RouterInputMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputSourceMetadataDetailsSchema: Schema<RouterInputSourceMetadataDetails> =
  s.object<RouterInputSourceMetadataDetails>(
    {
      sourceMetadataMessages: s.array(s.lazy(() => routerInputMessageSchema)),
      timestamp: s.string(),
      routerInputMetadata: s.optional(s.lazy(() => routerInputMetadataSchema)),
      _keysMap: {
        sourceMetadataMessages: "SourceMetadataMessages",
        timestamp: "Timestamp",
        routerInputMetadata: "RouterInputMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
