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
  routingScopeV1RouterInputRequestUpdateRouterInputSchema,
  type RoutingScopeV1RouterInputRequestUpdateRouterInput,
} from "./routing-scope-v1-router-input-request-update-router-input.js";
import {
  tierV1RouterInputRequestSchema,
  type TierV1RouterInputRequest,
} from "./tier-v1-router-input-request.js";

export type V1RouterInputRequestUpdateRouterInput = {
  /** The updated name for the router input. */
  name?: string;
  /** Exactly one member is set. */
  configuration?: RouterInputConfiguration;
  /** The updated maximum bitrate for the router input. */
  maximumBitrate?: number;
  /**
   * Specifies whether the router input can be assigned to outputs in different Regions. REGIONAL
   * (default) - can be assigned only to outputs in the same Region. GLOBAL - can be assigned to
   * outputs in any Region.
   */
  routingScope?: RoutingScopeV1RouterInputRequestUpdateRouterInput;
  /**
   * The updated tier level for the router input. The tier sets the maximum bitrate, in Mbps, for
   * the router input. Valid values include the following: INPUT_20 – 20 Mbps INPUT_50 – 50 Mbps
   * INPUT_100 – 100 Mbps INPUT_250 – 250 Mbps INPUT_500 – 500 Mbps The 250 Mbps and 500 Mbps tiers
   * are high-bitrate tiers that support TR-07 (JPEG XS) workflows.
   */
  tier?: TierV1RouterInputRequest;
  transitEncryption?: RouterInputTransitEncryption;
  /** Exactly one member is set. */
  maintenanceConfiguration?: MaintenanceConfiguration;
  /** Exactly one member is set. */
  contentQualityAnalysisConfiguration?: RouterContentQualityAnalysisConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterInputRequestUpdateRouterInputSchema: Schema<V1RouterInputRequestUpdateRouterInput> =
  s.object<V1RouterInputRequestUpdateRouterInput>(
    {
      name: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => routerInputConfigurationSchema)),
      maximumBitrate: s.optional(s.int()),
      routingScope: s.optional(s.lazy(() => routingScopeV1RouterInputRequestUpdateRouterInputSchema)),
      tier: s.optional(s.lazy(() => tierV1RouterInputRequestSchema)),
      transitEncryption: s.optional(s.lazy(() => routerInputTransitEncryptionSchema)),
      maintenanceConfiguration: s.optional(s.lazy(() => maintenanceConfigurationSchema)),
      contentQualityAnalysisConfiguration: s.optional(
        s.lazy(() => routerContentQualityAnalysisConfigurationSchema),
      ),
      _keysMap: {
        name: "Name",
        configuration: "Configuration",
        maximumBitrate: "MaximumBitrate",
        routingScope: "RoutingScope",
        tier: "Tier",
        transitEncryption: "TransitEncryption",
        maintenanceConfiguration: "MaintenanceConfiguration",
        contentQualityAnalysisConfiguration: "ContentQualityAnalysisConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
