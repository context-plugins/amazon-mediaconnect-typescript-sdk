import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether thumbnails are enabled or disabled. */
export const ThumbnailState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ThumbnailState = (typeof ThumbnailState)[keyof typeof ThumbnailState] | (string & {});

export const thumbnailStateSchema: EnumSchema<ThumbnailState> = s.enumOf<ThumbnailState>(ThumbnailState);
