import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorInformationSchema, type ColorInformation } from "./color-information.js";
import { frameResolutionSchema, type FrameResolution } from "./frame-resolution.js";
import {
  scanModeAwsMediaConnectOperationsApiSchema,
  type ScanModeAwsMediaConnectOperationsApi,
} from "./scan-mode-aws-media-connect-operations-api.js";

export type NdiMediaStreamInfo = {
  /** The type of media stream (for example, Video or Audio). */
  streamType: string;
  /** The codec used for the media stream. For NDI sources, use speed-hq. */
  codec: string;
  /** A unique identifier for the media stream. */
  streamId: number;
  /** The method used to display video frames. Used when the streamType is Video. */
  scanMode?: ScanModeAwsMediaConnectOperationsApi;
  color?: ColorInformation;
  frameResolution?: FrameResolution;
  /** The number of video frames displayed per second. Used when the streamType is Video. */
  frameRate?: string;
  /** The number of audio channels in the stream. Used when the streamType is Audio. */
  channels?: number;
  /**
   * The number of audio samples captured per second, measured in kilohertz (kHz). Used when the
   * streamType is Audio.
   */
  sampleRate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ndiMediaStreamInfoSchema: Schema<NdiMediaStreamInfo> = s.object<NdiMediaStreamInfo>(
  {
    streamType: s.string(),
    codec: s.string(),
    streamId: s.int(),
    scanMode: s.optional(s.lazy(() => scanModeAwsMediaConnectOperationsApiSchema)),
    color: s.optional(s.lazy(() => colorInformationSchema)),
    frameResolution: s.optional(s.lazy(() => frameResolutionSchema)),
    frameRate: s.optional(s.string()),
    channels: s.optional(s.int()),
    sampleRate: s.optional(s.int()),
    _keysMap: {
      streamType: "StreamType",
      codec: "Codec",
      streamId: "StreamId",
      scanMode: "ScanMode",
      color: "Color",
      frameResolution: "FrameResolution",
      frameRate: "FrameRate",
      channels: "Channels",
      sampleRate: "SampleRate",
    },
  },
  { additionalProperties: s.json() },
);
