import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The color primaries that the video stream uses (for example, BT709 or BT2020). */
export const ColorimetryAwsMediaConnectOperationsApi = {
  Bt709: "BT709",
  Bt470M: "BT470M",
  Bt470Bg: "BT470BG",
  Bt601: "BT601",
  Smpte240M: "SMPTE240M",
  GenericFilm: "GENERIC_FILM",
  Bt2020: "BT2020",
  Smpte428: "SMPTE428",
  Smpte431: "SMPTE431",
  Smpte432: "SMPTE432",
} as const;
export type ColorimetryAwsMediaConnectOperationsApi =
  | (typeof ColorimetryAwsMediaConnectOperationsApi)[keyof typeof ColorimetryAwsMediaConnectOperationsApi]
  | (string & {});

export const colorimetryAwsMediaConnectOperationsApiSchema: EnumSchema<ColorimetryAwsMediaConnectOperationsApi> =
  s.enumOf<ColorimetryAwsMediaConnectOperationsApi>(ColorimetryAwsMediaConnectOperationsApi);
