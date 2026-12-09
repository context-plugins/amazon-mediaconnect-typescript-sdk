import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity that manages the lifecycle of the associated source endpoint. Valid values include the
 * following: MANAGED – MediaConnect manages the lifecycle of the associated source endpoint.
 * UNMANAGED – You manage the lifecycle of the associated source endpoint.
 */
export const EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration = {
  Managed: "MANAGED",
  Unmanaged: "UNMANAGED",
} as const;
export type EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration =
  | (typeof EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration)[keyof typeof EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration]
  | (string & {});

export const endpointLifecycleManagementSourceEndpointRouterOutputConfigurationSchema: EnumSchema<EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration> =
  s.enumOf<EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration>(
    EndpointLifecycleManagementSourceEndpointRouterOutputConfiguration,
  );
