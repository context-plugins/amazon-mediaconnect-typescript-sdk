import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerInputMessageSchema, type RouterInputMessage } from "./router-input-message.js";

export type RouterInputThumbnailDetails = {
  /** The messages associated with the router input thumbnail. */
  thumbnailMessages: RouterInputMessage[];
  /** The thumbnail image, encoded as a Base64-encoded binary data object. */
  thumbnail?: string;
  /** The timecode associated with the thumbnail. */
  timecode?: string;
  /** The timestamp associated with the thumbnail. */
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputThumbnailDetailsSchema: Schema<RouterInputThumbnailDetails> =
  s.object<RouterInputThumbnailDetails>(
    {
      thumbnailMessages: s.array(s.lazy(() => routerInputMessageSchema)),
      thumbnail: s.optional(s.string()),
      timecode: s.optional(s.string()),
      timestamp: s.optional(s.string()),
      _keysMap: {
        thumbnailMessages: "ThumbnailMessages",
        thumbnail: "Thumbnail",
        timecode: "Timecode",
        timestamp: "Timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
