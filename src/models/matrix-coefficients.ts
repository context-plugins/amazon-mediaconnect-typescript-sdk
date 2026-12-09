import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The YCbCr matrix coefficients that the video stream uses (for example, BT709 or BT2020_NCL). */
export const MatrixCoefficients = {
  Identity: "IDENTITY",
  Bt709: "BT709",
  Fcc: "FCC",
  Bt470Bg: "BT470BG",
  Bt601: "BT601",
  Smpte240M: "SMPTE240M",
  Ycgco: "YCGCO",
  Bt2020Ncl: "BT2020_NCL",
  Bt2020Cl: "BT2020_CL",
  Smpte2085: "SMPTE2085",
  ChromaticityDerivedNcl: "CHROMATICITY_DERIVED_NCL",
  ChromaticityDerivedCl: "CHROMATICITY_DERIVED_CL",
  Bt2100Ictcp: "BT2100_ICTCP",
  IptC2: "IPT_C2",
} as const;
export type MatrixCoefficients = (typeof MatrixCoefficients)[keyof typeof MatrixCoefficients] | (string & {});

export const matrixCoefficientsSchema: EnumSchema<MatrixCoefficients> =
  s.enumOf<MatrixCoefficients>(MatrixCoefficients);
