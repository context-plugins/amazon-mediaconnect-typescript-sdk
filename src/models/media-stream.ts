import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaStreamAttributesSchema, type MediaStreamAttributes } from "./media-stream-attributes.js";
import { mediaStreamTypeSchema, type MediaStreamType } from "./media-stream-type.js";

export type MediaStream = {
  attributes?: MediaStreamAttributes;
  /** The sample rate for the stream. This value is measured in Hz. */
  clockRate?: number;
  /** A description that can help you quickly identify what your media stream is used for. */
  description?: string;
  /**
   * The format type number (sometimes referred to as RTP payload type) of the media stream.
   * MediaConnect assigns this value to the media stream. For ST 2110 JPEG XS outputs, you need to
   * provide this value to the receiver.
   */
  fmt: number;
  /** A unique identifier for the media stream. */
  mediaStreamId: number;
  /** A name that helps you distinguish one media stream from another. */
  mediaStreamName: string;
  /** The type of media stream. */
  mediaStreamType: MediaStreamType;
  /** The resolution of the video. */
  videoFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaStreamSchema: Schema<MediaStream> = s.object<MediaStream>(
  {
    attributes: s.optional(s.lazy(() => mediaStreamAttributesSchema)),
    clockRate: s.optional(s.int()),
    description: s.optional(s.string()),
    fmt: s.int(),
    mediaStreamId: s.int(),
    mediaStreamName: s.string(),
    mediaStreamType: mediaStreamTypeSchema,
    videoFormat: s.optional(s.string()),
    _keysMap: {
      attributes: "Attributes",
      clockRate: "ClockRate",
      description: "Description",
      fmt: "Fmt",
      mediaStreamId: "MediaStreamId",
      mediaStreamName: "MediaStreamName",
      mediaStreamType: "MediaStreamType",
      videoFormat: "VideoFormat",
    },
  },
  { additionalProperties: s.json() },
);
