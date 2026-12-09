import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageDetailSchema, type MessageDetail } from "./message-detail.js";
import { ndiMediaInfoSchema, type NdiMediaInfo } from "./ndi-media-info.js";
import { ndiSourceInfoSchema, type NdiSourceInfo } from "./ndi-source-info.js";

export type NdiSourceMetadataInfo = {
  activeSource?: NdiSourceInfo;
  /**
   * A list of the available upstream NDI senders aggregated from all of your configured discovery
   * servers.
   */
  discoveredSources: NdiSourceInfo[];
  mediaInfo: NdiMediaInfo;
  /** Any status messages or error codes related to the NDI source and its metadata. */
  messages: MessageDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ndiSourceMetadataInfoSchema: Schema<NdiSourceMetadataInfo> = s.object<NdiSourceMetadataInfo>(
  {
    activeSource: s.optional(s.lazy(() => ndiSourceInfoSchema)),
    discoveredSources: s.array(s.lazy(() => ndiSourceInfoSchema)),
    mediaInfo: ndiMediaInfoSchema,
    messages: s.array(s.lazy(() => messageDetailSchema)),
    _keysMap: {
      activeSource: "ActiveSource",
      discoveredSources: "DiscoveredSources",
      mediaInfo: "MediaInfo",
      messages: "Messages",
    },
  },
  { additionalProperties: s.json() },
);
