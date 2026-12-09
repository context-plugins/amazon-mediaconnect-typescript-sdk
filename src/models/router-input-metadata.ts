import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transportMediaInfoSchema, type TransportMediaInfo } from "./transport-media-info.js";

/** Exactly one member is set. */
export type RouterInputMetadata = {
  transportStreamMediaInfo?: TransportMediaInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputMetadataSchema: Schema<RouterInputMetadata> = s.object<RouterInputMetadata>(
  {
    transportStreamMediaInfo: s.optional(s.lazy(() => transportMediaInfoSchema)),
    _keysMap: {
      transportStreamMediaInfo: "TransportStreamMediaInfo",
    },
  },
  { additionalProperties: s.json() },
);
