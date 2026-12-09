import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of media stream. */
export const MediaStreamType = {
  Video: "video",
  Audio: "audio",
  AncillaryData: "ancillary-data",
} as const;
export type MediaStreamType = (typeof MediaStreamType)[keyof typeof MediaStreamType] | (string & {});

export const mediaStreamTypeSchema: EnumSchema<MediaStreamType> = s.enumOf<MediaStreamType>(MediaStreamType);
