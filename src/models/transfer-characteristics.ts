import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The transfer characteristics that the video stream uses (for example, BT601, BT709, BT2100_PQ, or
 * BT2100_HLG).
 */
export const TransferCharacteristics = {
  Bt709: "BT709",
  Bt470M: "BT470M",
  Bt470Bg: "BT470BG",
  Bt601: "BT601",
  Smpte240M: "SMPTE240M",
  Linear: "LINEAR",
  Log100: "LOG100",
  Log316: "LOG316",
  Iec6196624: "IEC61966_2_4",
  Bt1361Ecg: "BT1361_ECG",
  Iec6196621: "IEC61966_2_1",
  Bt202010: "BT2020_10",
  Bt202012: "BT2020_12",
  Bt2100Pq: "BT2100_PQ",
  Smpte428: "SMPTE428",
  Bt2100Hlg: "BT2100_HLG",
} as const;
export type TransferCharacteristics =
  | (typeof TransferCharacteristics)[keyof typeof TransferCharacteristics]
  | (string & {});

export const transferCharacteristicsSchema: EnumSchema<TransferCharacteristics> =
  s.enumOf<TransferCharacteristics>(TransferCharacteristics);
