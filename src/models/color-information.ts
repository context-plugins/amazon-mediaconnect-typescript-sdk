import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  colorimetryAwsMediaConnectOperationsApiSchema,
  type ColorimetryAwsMediaConnectOperationsApi,
} from "./colorimetry-aws-media-connect-operations-api.js";
import { matrixCoefficientsSchema, type MatrixCoefficients } from "./matrix-coefficients.js";
import { transferCharacteristicsSchema, type TransferCharacteristics } from "./transfer-characteristics.js";

export type ColorInformation = {
  /** The color primaries that the video stream uses (for example, BT709 or BT2020). */
  colorimetry?: ColorimetryAwsMediaConnectOperationsApi;
  /**
   * The transfer characteristics that the video stream uses (for example, BT601, BT709, BT2100_PQ,
   * or BT2100_HLG).
   */
  transferCharacteristics?: TransferCharacteristics;
  /**
   * The YCbCr matrix coefficients that the video stream uses (for example, BT709 or BT2020_NCL).
   */
  matrixCoefficients?: MatrixCoefficients;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorInformationSchema: Schema<ColorInformation> = s.object<ColorInformation>(
  {
    colorimetry: s.optional(s.lazy(() => colorimetryAwsMediaConnectOperationsApiSchema)),
    transferCharacteristics: s.optional(s.lazy(() => transferCharacteristicsSchema)),
    matrixCoefficients: s.optional(s.lazy(() => matrixCoefficientsSchema)),
    _keysMap: {
      colorimetry: "Colorimetry",
      transferCharacteristics: "TransferCharacteristics",
      matrixCoefficients: "MatrixCoefficients",
    },
  },
  { additionalProperties: s.json() },
);
