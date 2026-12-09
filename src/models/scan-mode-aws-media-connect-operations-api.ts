import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method used to display video frames. Used when the streamType is Video. */
export const ScanModeAwsMediaConnectOperationsApi = {
  Progressive: "progressive",
  Interlace: "interlace",
  ProgressiveSegmentedFrame: "progressive-segmented-frame",
} as const;
export type ScanModeAwsMediaConnectOperationsApi =
  | (typeof ScanModeAwsMediaConnectOperationsApi)[keyof typeof ScanModeAwsMediaConnectOperationsApi]
  | (string & {});

export const scanModeAwsMediaConnectOperationsApiSchema: EnumSchema<ScanModeAwsMediaConnectOperationsApi> =
  s.enumOf<ScanModeAwsMediaConnectOperationsApi>(ScanModeAwsMediaConnectOperationsApi);
