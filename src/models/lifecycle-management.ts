import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity that manages the lifecycle of the destination endpoint. */
export const LifecycleManagement = {
  Managed: "MANAGED",
  Unmanaged: "UNMANAGED",
} as const;
export type LifecycleManagement =
  | (typeof LifecycleManagement)[keyof typeof LifecycleManagement]
  | (string & {});

export const lifecycleManagementSchema: EnumSchema<LifecycleManagement> =
  s.enumOf<LifecycleManagement>(LifecycleManagement);
