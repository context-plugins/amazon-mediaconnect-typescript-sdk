import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sharing state of the source endpoint. */
export const ResourceShareStateAwsMediaConnectOperationsApi = {
  Shared: "SHARED",
  Unshared: "UNSHARED",
} as const;
export type ResourceShareStateAwsMediaConnectOperationsApi =
  | (typeof ResourceShareStateAwsMediaConnectOperationsApi)[keyof typeof ResourceShareStateAwsMediaConnectOperationsApi]
  | (string & {});

export const resourceShareStateAwsMediaConnectOperationsApiSchema: EnumSchema<ResourceShareStateAwsMediaConnectOperationsApi> =
  s.enumOf<ResourceShareStateAwsMediaConnectOperationsApi>(ResourceShareStateAwsMediaConnectOperationsApi);
