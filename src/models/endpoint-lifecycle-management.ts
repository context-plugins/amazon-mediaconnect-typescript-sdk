import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity that manages the lifecycle of the associated destination endpoint. Valid values
 * include the following: MANAGED – MediaConnect manages the lifecycle of the associated destination
 * endpoint. UNMANAGED – You manage the lifecycle of the associated destination endpoint.
 */
export const EndpointLifecycleManagement = {
  Managed: "MANAGED",
  Unmanaged: "UNMANAGED",
} as const;
export type EndpointLifecycleManagement =
  | (typeof EndpointLifecycleManagement)[keyof typeof EndpointLifecycleManagement]
  | (string & {});

export const endpointLifecycleManagementSchema: EnumSchema<EndpointLifecycleManagement> =
  s.enumOf<EndpointLifecycleManagement>(EndpointLifecycleManagement);
