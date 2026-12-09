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
import { tierRouterOutputSchema, type TierRouterOutput } from "./tier-router-output.js";

export type V1RouterOutputRequest = {
  /** The name of the router output. */
  name: string;
  /** Exactly one member is set. */
  configuration: RouterOutputConfiguration;
  /** The maximum bitrate for the router output. */
  maximumBitrate: number;
  /**
   * Specifies whether the router output can take inputs that are in different Regions. REGIONAL
   * (default) - can only take inputs from same Region. GLOBAL - can take inputs from any Region.
   */
  routingScope: RoutingScopeV1RouterOutputRequest;
  /**
   * The tier level for the router output. The tier sets the maximum bitrate, in Mbps, for the
   * router output. Valid values include the following: OUTPUT_20 – 20 Mbps OUTPUT_50 – 50 Mbps
   * OUTPUT_100 – 100 Mbps OUTPUT_250 – 250 Mbps OUTPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps
   * tiers are high-bitrate tiers that support TR-07 (JPEG XS) workflows.
   */
  tier: TierRouterOutput;
  /**
   * The Amazon Web Services Region for the router output. Defaults to the current region if not
   * specified.
   */
  regionName?: string;
  /**
   * The Availability Zone where you want to create the router output. This must be a valid
   * Availability Zone for the region specified by regionName, or the current region if no
   * regionName is provided.
   */
  availabilityZone?: string;
  /** Exactly one member is set. */
  maintenanceConfiguration?: MaintenanceConfiguration;
  /** Key-value pairs that can be used to tag this router output. */
  tags?: Record<string, string>;
  fabricConfiguration?: FabricConfiguration;
  /** A unique identifier for the request to ensure idempotency. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterOutputRequestSchema: Schema<V1RouterOutputRequest> = s.object<V1RouterOutputRequest>(
  {
    name: s.string(),
    configuration: routerOutputConfigurationSchema,
    maximumBitrate: s.int(),
    routingScope: routingScopeV1RouterOutputRequestSchema,
    tier: tierRouterOutputSchema,
    regionName: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    maintenanceConfiguration: s.optional(s.lazy(() => maintenanceConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    fabricConfiguration: s.optional(s.lazy(() => fabricConfigurationSchema)),
    clientToken: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      configuration: "Configuration",
      maximumBitrate: "MaximumBitrate",
      routingScope: "RoutingScope",
      tier: "Tier",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      maintenanceConfiguration: "MaintenanceConfiguration",
      tags: "Tags",
      fabricConfiguration: "FabricConfiguration",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
