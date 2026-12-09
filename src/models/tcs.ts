import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The transfer characteristic system (TCS) that is used in the video. */
export const Tcs = {
  Sdr: "SDR",
  Pq: "PQ",
  Hlg: "HLG",
  Linear: "LINEAR",
  Bt2100Linpq: "BT2100LINPQ",
  Bt2100Linhlg: "BT2100LINHLG",
  St20651: "ST2065-1",
  St4281: "ST428-1",
  Density: "DENSITY",
} as const;
export type Tcs = (typeof Tcs)[keyof typeof Tcs] | (string & {});

export const tcsSchema: EnumSchema<Tcs> = s.enumOf<Tcs>(Tcs);
