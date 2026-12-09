import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { colorimetryFmtpRequestSchema, type ColorimetryFmtpRequest } from "./colorimetry-fmtp-request.js";
import { rangeSchema, type Range } from "./range.js";
import { scanModeSchema, type ScanMode } from "./scan-mode.js";
import { tcsSchema, type Tcs } from "./tcs.js";

export type FmtpRequest = {
  /** The format of the audio channel. */
  channelOrder?: string;
  /** The format that is used for the representation of color. */
  colorimetry?: ColorimetryFmtpRequest;
  /**
   * The frame rate for the video stream, in frames/second. For example: 60000/1001. If you specify
   * a whole number, MediaConnect uses a ratio of N/1. For example, if you specify 60, MediaConnect
   * uses 60/1 as the exactFramerate.
   */
  exactFramerate?: string;
  /** The pixel aspect ratio (PAR) of the video. */
  par?: string;
  /** The encoding range of the video. */
  range?: Range;
  /** The type of compression that was used to smooth the video’s appearance. */
  scanMode?: ScanMode;
  /** The transfer characteristic system (TCS) that is used in the video. */
  tcs?: Tcs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fmtpRequestSchema: Schema<FmtpRequest> = s.object<FmtpRequest>(
  {
    channelOrder: s.optional(s.string()),
    colorimetry: s.optional(s.lazy(() => colorimetryFmtpRequestSchema)),
    exactFramerate: s.optional(s.string()),
    par: s.optional(s.string()),
    range: s.optional(s.lazy(() => rangeSchema)),
    scanMode: s.optional(s.lazy(() => scanModeSchema)),
    tcs: s.optional(s.lazy(() => tcsSchema)),
    _keysMap: {
      channelOrder: "ChannelOrder",
      colorimetry: "Colorimetry",
      exactFramerate: "ExactFramerate",
      par: "Par",
      range: "Range",
      scanMode: "ScanMode",
      tcs: "Tcs",
    },
  },
  { additionalProperties: s.json() },
);
