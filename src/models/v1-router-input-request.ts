import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maintenanceConfigurationSchema,
  type MaintenanceConfiguration,
} from "./maintenance-configuration.js";
import {
  routerContentQualityAnalysisConfigurationSchema,
  type RouterContentQualityAnalysisConfiguration,
} from "./router-content-quality-analysis-configuration.js";
import {
  routerInputConfigurationSchema,
  type RouterInputConfiguration,
} from "./router-input-configuration.js";
import {
  routerInputTransitEncryptionSchema,
  type RouterInputTransitEncryption,
} from "./router-input-transit-encryption.js";
import {
  routingScopeV1RouterInputRequestSchema,
  type RoutingScopeV1RouterInputRequest,
} from "./routing-scope-v1-router-input-request.js";
import { tierSchema, type Tier } from "./tier.js";

export type V1RouterInputRequest = {
  /** The name of the router input. */
  name: string;
  /** Exactly one member is set. */
  configuration: RouterInputConfiguration;
  /** The maximum bitrate for the router input. */
  maximumBitrate: number;
  /**
   * Specifies whether the router input can be assigned to outputs in different Regions. REGIONAL
   * (default) - connects only to outputs in same Region. GLOBAL - connects to outputs in any
   * Region.
   */
  routingScope: RoutingScopeV1RouterInputRequest;
  /**
   * The tier level for the router input. The tier sets the maximum bitrate, in Mbps, for the router
   * input. Valid values include the following: INPUT_20 – 20 Mbps INPUT_50 – 50 Mbps INPUT_100 –
   * 100 Mbps INPUT_250 – 250 Mbps INPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps tiers are
   * high-bitrate tiers that support TR-07 (JPEG XS) workflows.
   */
  tier: Tier;
  /**
   * The Amazon Web Services Region for the router input. Defaults to the current region if not
   * specified.
   */
  regionName?: string;
  /**
   * The Availability Zone where you want to create the router input. This must be a valid
   * Availability Zone for the region specified by regionName, or the current region if no
   * regionName is provided.
   */
  availabilityZone?: string;
  transitEncryption?: RouterInputTransitEncryption;
  /** Exactly one member is set. */
  maintenanceConfiguration?: MaintenanceConfiguration;
  /** Key-value pairs that can be used to tag and organize this router input. */
  tags?: Record<string, string>;
  /** A unique identifier for the request to ensure idempotency. */
  clientToken?: string;
  /** Exactly one member is set. */
  contentQualityAnalysisConfiguration?: RouterContentQualityAnalysisConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterInputRequestSchema: Schema<V1RouterInputRequest> = s.object<V1RouterInputRequest>(
  {
    name: s.string(),
    configuration: routerInputConfigurationSchema,
    maximumBitrate: s.int(),
    routingScope: routingScopeV1RouterInputRequestSchema,
    tier: tierSchema,
    regionName: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    transitEncryption: s.optional(s.lazy(() => routerInputTransitEncryptionSchema)),
    maintenanceConfiguration: s.optional(s.lazy(() => maintenanceConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    contentQualityAnalysisConfiguration: s.optional(
      s.lazy(() => routerContentQualityAnalysisConfigurationSchema),
    ),
    _keysMap: {
      name: "Name",
      configuration: "Configuration",
      maximumBitrate: "MaximumBitrate",
      routingScope: "RoutingScope",
      tier: "Tier",
      regionName: "RegionName",
      availabilityZone: "AvailabilityZone",
      transitEncryption: "TransitEncryption",
      maintenanceConfiguration: "MaintenanceConfiguration",
      tags: "Tags",
      clientToken: "ClientToken",
      contentQualityAnalysisConfiguration: "ContentQualityAnalysisConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
