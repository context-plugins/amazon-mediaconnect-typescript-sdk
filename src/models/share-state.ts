import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sharing state of the endpoint. Valid values include the following: SHARED – The endpoint is
 * shared with one or more accounts. UNSHARED – The endpoint is not shared with other accounts.
 */
export const ShareState = {
  Shared: "SHARED",
  Unshared: "UNSHARED",
} as const;
export type ShareState = (typeof ShareState)[keyof typeof ShareState] | (string & {});

export const shareStateSchema: EnumSchema<ShareState> = s.enumOf<ShareState>(ShareState);
