import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sharing state of the destination endpoint. */
export const ResourceShareState = {
  Shared: "SHARED",
  Unshared: "UNSHARED",
} as const;
export type ResourceShareState = (typeof ResourceShareState)[keyof typeof ResourceShareState] | (string & {});

export const resourceShareStateSchema: EnumSchema<ResourceShareState> =
  s.enumOf<ResourceShareState>(ResourceShareState);
