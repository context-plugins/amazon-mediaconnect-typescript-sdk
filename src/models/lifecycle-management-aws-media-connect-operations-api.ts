import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity that manages the lifecycle of the source endpoint. */
export const LifecycleManagementAwsMediaConnectOperationsApi = {
  Managed: "MANAGED",
  Unmanaged: "UNMANAGED",
} as const;
export type LifecycleManagementAwsMediaConnectOperationsApi =
  | (typeof LifecycleManagementAwsMediaConnectOperationsApi)[keyof typeof LifecycleManagementAwsMediaConnectOperationsApi]
  | (string & {});

export const lifecycleManagementAwsMediaConnectOperationsApiSchema: EnumSchema<LifecycleManagementAwsMediaConnectOperationsApi> =
  s.enumOf<LifecycleManagementAwsMediaConnectOperationsApi>(LifecycleManagementAwsMediaConnectOperationsApi);
