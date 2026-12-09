import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NdiSourceSettings = {
  /**
   * The exact name of an existing NDI sender that's registered with your discovery server. If
   * included, the format of this name must be MACHINENAME (ProgramName).
   */
  sourceName?: string;
  /**
   * The audio reference level of the NDI sender, in decibels relative to full scale (dBFS). Common
   * values are -20 (NDI and SMPTE) and -18 (EBU). If you don't specify this field, MediaConnect
   * uses -20.
   */
  audioReferenceLevel?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ndiSourceSettingsSchema: Schema<NdiSourceSettings> = s.object<NdiSourceSettings>(
  {
    sourceName: s.optional(s.string()),
    audioReferenceLevel: s.optional(s.int()),
    _keysMap: {
      sourceName: "SourceName",
      audioReferenceLevel: "AudioReferenceLevel",
    },
  },
  { additionalProperties: s.json() },
);
