import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether this account owns the source endpoint or consumes it from another account
 * through RAM.
 */
export const ResourceShareOwnershipAwsMediaConnectOperationsApi = {
  Owned: "OWNED",
  Consumed: "CONSUMED",
} as const;
export type ResourceShareOwnershipAwsMediaConnectOperationsApi =
  | (typeof ResourceShareOwnershipAwsMediaConnectOperationsApi)[keyof typeof ResourceShareOwnershipAwsMediaConnectOperationsApi]
  | (string & {});

export const resourceShareOwnershipAwsMediaConnectOperationsApiSchema: EnumSchema<ResourceShareOwnershipAwsMediaConnectOperationsApi> =
  s.enumOf<ResourceShareOwnershipAwsMediaConnectOperationsApi>(
    ResourceShareOwnershipAwsMediaConnectOperationsApi,
  );
