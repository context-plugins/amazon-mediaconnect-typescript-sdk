import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format that is used for the representation of color. */
export const ColorimetryFmtpRequest = {
  Bt601: "BT601",
  Bt709: "BT709",
  Bt2020: "BT2020",
  Bt2100: "BT2100",
  St20651: "ST2065-1",
  St20653: "ST2065-3",
  Xyz: "XYZ",
} as const;
export type ColorimetryFmtpRequest =
  | (typeof ColorimetryFmtpRequest)[keyof typeof ColorimetryFmtpRequest]
  | (string & {});

export const colorimetryFmtpRequestSchema: EnumSchema<ColorimetryFmtpRequest> =
  s.enumOf<ColorimetryFmtpRequest>(ColorimetryFmtpRequest);
