import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationNetworkingTypeSchema,
  type DestinationNetworkingType,
} from "./destination-networking-type.js";
import {
  protocolAwsMediaConnectDestinationendpointApiSchema,
  type ProtocolAwsMediaConnectDestinationendpointApi,
} from "./protocol-aws-media-connect-destinationendpoint-api.js";
import {
  standardDestinationEndpointNetworkingConfigurationSchema,
  type StandardDestinationEndpointNetworkingConfiguration,
} from "./standard-destination-endpoint-networking-configuration.js";
import {
  standardDestinationEndpointProtocolConfigurationSchema,
  type StandardDestinationEndpointProtocolConfiguration,
} from "./standard-destination-endpoint-protocol-configuration.js";

export type StandardDestinationEndpointConfiguration = {
  /** The name of the destination endpoint. */
  name: string;
  /** Exactly one member is set. */
  destinationNetworkingConfiguration: StandardDestinationEndpointNetworkingConfiguration;
  /** Exactly one member is set. */
  protocolConfiguration: StandardDestinationEndpointProtocolConfiguration;
  /**
   * The networking type of the destination endpoint. Valid values include the following: PUBLIC –
   * The destination endpoint is publicly accessible. VPC – The destination endpoint is in a virtual
   * private cloud (VPC).
   */
  destinationNetworkingType?: DestinationNetworkingType;
  /**
   * The protocol used by the destination endpoint. Valid values include the following: RTP –
   * Real-time Transport Protocol. RIST – Reliable Internet Stream Transport. SRT_CALLER – Secure
   * Reliable Transport (SRT) in caller mode. SRT_LISTENER – Secure Reliable Transport (SRT) in
   * listener mode.
   */
  protocol?: ProtocolAwsMediaConnectDestinationendpointApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardDestinationEndpointConfigurationSchema: Schema<StandardDestinationEndpointConfiguration> =
  s.object<StandardDestinationEndpointConfiguration>(
    {
      name: s.string(),
      destinationNetworkingConfiguration: standardDestinationEndpointNetworkingConfigurationSchema,
      protocolConfiguration: standardDestinationEndpointProtocolConfigurationSchema,
      destinationNetworkingType: s.optional(s.lazy(() => destinationNetworkingTypeSchema)),
      protocol: s.optional(s.lazy(() => protocolAwsMediaConnectDestinationendpointApiSchema)),
      _keysMap: {
        name: "Name",
        destinationNetworkingConfiguration: "DestinationNetworkingConfiguration",
        protocolConfiguration: "ProtocolConfiguration",
        destinationNetworkingType: "DestinationNetworkingType",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
