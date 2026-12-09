import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fabricConfigurationSchema, type FabricConfiguration } from "./fabric-configuration.js";
import {
  maintenanceConfigurationSchema,
  type MaintenanceConfiguration,
} from "./maintenance-configuration.js";
import {
  routerOutputConfigurationSchema,
  type RouterOutputConfiguration,
} from "./router-output-configuration.js";
import {
  routingScopeV1RouterOutputRequestSchema,
  type RoutingScopeV1RouterOutputRequest,
} from "./routing-scope-v1-router-output-request.js";
import {
  tierV1RouterOutputRequestSchema,
  type TierV1RouterOutputRequest,
} from "./tier-v1-router-output-request.js";

export type V1RouterOutputRequestUpdateRouterOutput = {
  /** The updated name for the router output. */
  name?: string;
  /** Exactly one member is set. */
  configuration?: RouterOutputConfiguration;
  /** The updated maximum bitrate for the router output. */
  maximumBitrate?: number;
  /**
   * Specifies whether the router output can take inputs that are in different Regions. REGIONAL
   * (default) - can only take inputs from same Region. GLOBAL - can take inputs from any Region.
   */
  routingScope?: RoutingScopeV1RouterOutputRequest;
  /**
   * The updated tier level for the router output. The tier sets the maximum bitrate, in Mbps, for
   * the router output. Valid values include the following: OUTPUT_20 – 20 Mbps OUTPUT_50 – 50 Mbps
   * OUTPUT_100 – 100 Mbps OUTPUT_250 – 250 Mbps OUTPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps
   * tiers are high-bitrate tiers that support TR-07 (JPEG XS) workflows.
   */
  tier?: TierV1RouterOutputRequest;
  /** Exactly one member is set. */
  maintenanceConfiguration?: MaintenanceConfiguration;
  fabricConfiguration?: FabricConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterOutputRequestUpdateRouterOutputSchema: Schema<V1RouterOutputRequestUpdateRouterOutput> =
  s.object<V1RouterOutputRequestUpdateRouterOutput>(
    {
      name: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => routerOutputConfigurationSchema)),
      maximumBitrate: s.optional(s.int()),
      routingScope: s.optional(s.lazy(() => routingScopeV1RouterOutputRequestSchema)),
      tier: s.optional(s.lazy(() => tierV1RouterOutputRequestSchema)),
      maintenanceConfiguration: s.optional(s.lazy(() => maintenanceConfigurationSchema)),
      fabricConfiguration: s.optional(s.lazy(() => fabricConfigurationSchema)),
      _keysMap: {
        name: "Name",
        configuration: "Configuration",
        maximumBitrate: "MaximumBitrate",
        routingScope: "RoutingScope",
        tier: "Tier",
        maintenanceConfiguration: "MaintenanceConfiguration",
        fabricConfiguration: "FabricConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
