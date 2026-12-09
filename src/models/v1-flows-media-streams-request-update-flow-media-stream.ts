import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaStreamAttributesRequestSchema,
  type MediaStreamAttributesRequest,
} from "./media-stream-attributes-request.js";
import { mediaStreamTypeSchema, type MediaStreamType } from "./media-stream-type.js";

export type V1FlowsMediaStreamsRequestUpdateFlowMediaStream = {
  attributes?: MediaStreamAttributesRequest;
  /** The sample rate for the stream. This value in measured in kHz. */
  clockRate?: number;
  /** A description that can help you quickly identify what your media stream is used for. */
  description?: string;
  /** The type of media stream. */
  mediaStreamType?: MediaStreamType;
  /** The resolution of the video. */
  videoFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1FlowsMediaStreamsRequestUpdateFlowMediaStreamSchema: Schema<V1FlowsMediaStreamsRequestUpdateFlowMediaStream> =
  s.object<V1FlowsMediaStreamsRequestUpdateFlowMediaStream>(
    {
      attributes: s.optional(s.lazy(() => mediaStreamAttributesRequestSchema)),
      clockRate: s.optional(s.int()),
      description: s.optional(s.string()),
      mediaStreamType: s.optional(s.lazy(() => mediaStreamTypeSchema)),
      videoFormat: s.optional(s.string()),
      _keysMap: {
        attributes: "Attributes",
        clockRate: "ClockRate",
        description: "Description",
        mediaStreamType: "MediaStreamType",
        videoFormat: "VideoFormat",
      },
    },
    { additionalProperties: s.json() },
  );
