import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationEndpointRouterInputConfigurationSchema,
  type DestinationEndpointRouterInputConfiguration,
} from "./destination-endpoint-router-input-configuration.js";
import {
  failoverRouterInputConfigurationSchema,
  type FailoverRouterInputConfiguration,
} from "./failover-router-input-configuration.js";
import {
  mediaConnectFlowRouterInputConfigurationSchema,
  type MediaConnectFlowRouterInputConfiguration,
} from "./media-connect-flow-router-input-configuration.js";
import {
  mediaLiveChannelRouterInputConfigurationSchema,
  type MediaLiveChannelRouterInputConfiguration,
} from "./media-live-channel-router-input-configuration.js";
import {
  mergeRouterInputConfigurationSchema,
  type MergeRouterInputConfiguration,
} from "./merge-router-input-configuration.js";
import {
  standardRouterInputConfigurationSchema,
  type StandardRouterInputConfiguration,
} from "./standard-router-input-configuration.js";

/** Exactly one member is set. */
export type RouterInputConfiguration = {
  destinationEndpoint?: DestinationEndpointRouterInputConfiguration;
  standard?: StandardRouterInputConfiguration;
  mediaLiveChannel?: MediaLiveChannelRouterInputConfiguration;
  failover?: FailoverRouterInputConfiguration;
  mediaConnectFlow?: MediaConnectFlowRouterInputConfiguration;
  merge?: MergeRouterInputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputConfigurationSchema: Schema<RouterInputConfiguration> =
  s.object<RouterInputConfiguration>(
    {
      destinationEndpoint: s.optional(s.lazy(() => destinationEndpointRouterInputConfigurationSchema)),
      standard: s.optional(s.lazy(() => standardRouterInputConfigurationSchema)),
      mediaLiveChannel: s.optional(s.lazy(() => mediaLiveChannelRouterInputConfigurationSchema)),
      failover: s.optional(s.lazy(() => failoverRouterInputConfigurationSchema)),
      mediaConnectFlow: s.optional(s.lazy(() => mediaConnectFlowRouterInputConfigurationSchema)),
      merge: s.optional(s.lazy(() => mergeRouterInputConfigurationSchema)),
      _keysMap: {
        destinationEndpoint: "DestinationEndpoint",
        standard: "Standard",
        mediaLiveChannel: "MediaLiveChannel",
        failover: "Failover",
        mediaConnectFlow: "MediaConnectFlow",
        merge: "Merge",
      },
    },
    { additionalProperties: s.json() },
  );
