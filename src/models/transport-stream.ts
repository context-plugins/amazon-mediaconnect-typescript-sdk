import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorInformationSchema, type ColorInformation } from "./color-information.js";
import { frameResolutionSchema, type FrameResolution } from "./frame-resolution.js";

export type TransportStream = {
  /** The number of channels in the audio stream. */
  channels?: number;
  /** The codec used by the stream. */
  codec?: string;
  color?: ColorInformation;
  /** The frame rate used by the video stream. */
  frameRate?: string;
  frameResolution?: FrameResolution;
  /** The Packet ID (PID) as it is reported in the Program Map Table. */
  pid: number;
  /** The sample rate used by the audio stream. */
  sampleRate?: number;
  /** The sample bit size used by the audio stream. */
  sampleSize?: number;
  /** The Stream Type as it is reported in the Program Map Table. */
  streamType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transportStreamSchema: Schema<TransportStream> = s.object<TransportStream>(
  {
    channels: s.optional(s.int()),
    codec: s.optional(s.string()),
    color: s.optional(s.lazy(() => colorInformationSchema)),
    frameRate: s.optional(s.string()),
    frameResolution: s.optional(s.lazy(() => frameResolutionSchema)),
    pid: s.int(),
    sampleRate: s.optional(s.int()),
    sampleSize: s.optional(s.int()),
    streamType: s.string(),
    _keysMap: {
      channels: "Channels",
      codec: "Codec",
      color: "Color",
      frameRate: "FrameRate",
      frameResolution: "FrameResolution",
      pid: "Pid",
      sampleRate: "SampleRate",
      sampleSize: "SampleSize",
      streamType: "StreamType",
    },
  },
  { additionalProperties: s.json() },
);
