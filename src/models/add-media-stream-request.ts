import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaStreamAttributesRequestSchema,
  type MediaStreamAttributesRequest,
} from "./media-stream-attributes-request.js";
import { mediaStreamTypeSchema, type MediaStreamType } from "./media-stream-type.js";

export type AddMediaStreamRequest = {
  attributes?: MediaStreamAttributesRequest;
  /**
   * The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data,
   * set this value to 90000. If the media stream type is audio, set this value to either 48000 or
   * 96000.
   */
  clockRate?: number;
  /** A description that can help you quickly identify what your media stream is used for. */
  description?: string;
  /** A unique identifier for the media stream. */
  mediaStreamId: number;
  /** A name that helps you distinguish one media stream from another. */
  mediaStreamName: string;
  /** The type of media stream. */
  mediaStreamType: MediaStreamType;
  /** The resolution of the video. */
  videoFormat?: string;
  /** The key-value pairs that can be used to tag and organize the media stream. */
  mediaStreamTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addMediaStreamRequestSchema: Schema<AddMediaStreamRequest> = s.object<AddMediaStreamRequest>(
  {
    attributes: s.optional(s.lazy(() => mediaStreamAttributesRequestSchema)),
    clockRate: s.optional(s.int()),
    description: s.optional(s.string()),
    mediaStreamId: s.int(),
    mediaStreamName: s.string(),
    mediaStreamType: mediaStreamTypeSchema,
    videoFormat: s.optional(s.string()),
    mediaStreamTags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      attributes: "Attributes",
      clockRate: "ClockRate",
      description: "Description",
      mediaStreamId: "MediaStreamId",
      mediaStreamName: "MediaStreamName",
      mediaStreamType: "MediaStreamType",
      videoFormat: "VideoFormat",
      mediaStreamTags: "MediaStreamTags",
    },
  },
  { additionalProperties: s.json() },
);
