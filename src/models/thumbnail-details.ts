import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageDetailSchema, type MessageDetail } from "./message-detail.js";

export type ThumbnailDetails = {
  /** The ARN of the flow that DescribeFlowSourceThumbnail was performed on. */
  flowArn: string;
  /** Thumbnail Base64 string. */
  thumbnail?: string;
  /** Status code and messages about the flow source thumbnail. */
  thumbnailMessages: MessageDetail[];
  /** Timecode of thumbnail. */
  timecode?: string;
  /** The timestamp of when thumbnail was generated. */
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thumbnailDetailsSchema: Schema<ThumbnailDetails> = s.object<ThumbnailDetails>(
  {
    flowArn: s.string(),
    thumbnail: s.optional(s.string()),
    thumbnailMessages: s.array(s.lazy(() => messageDetailSchema)),
    timecode: s.optional(s.string()),
    timestamp: s.optional(s.string()),
    _keysMap: {
      flowArn: "FlowArn",
      thumbnail: "Thumbnail",
      thumbnailMessages: "ThumbnailMessages",
      timecode: "Timecode",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
