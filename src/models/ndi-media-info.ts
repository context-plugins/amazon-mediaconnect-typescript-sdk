import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ndiMediaStreamInfoSchema, type NdiMediaStreamInfo } from "./ndi-media-stream-info.js";

export type NdiMediaInfo = {
  /**
   * A list of the individual media streams that make up the NDI source. This includes details about
   * each stream's codec, resolution, frame rate, audio channels, and other parameters.
   */
  streams: NdiMediaStreamInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ndiMediaInfoSchema: Schema<NdiMediaInfo> = s.object<NdiMediaInfo>(
  {
    streams: s.array(s.lazy(() => ndiMediaStreamInfoSchema)),
    _keysMap: {
      streams: "Streams",
    },
  },
  { additionalProperties: s.json() },
);
