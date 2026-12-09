import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolStandardSourceEndpointConfigurationSchema,
  type ProtocolStandardSourceEndpointConfiguration,
} from "./protocol-standard-source-endpoint-configuration.js";
import { sourceNetworkingTypeSchema, type SourceNetworkingType } from "./source-networking-type.js";
import {
  standardSourceEndpointNetworkingConfigurationSchema,
  type StandardSourceEndpointNetworkingConfiguration,
} from "./standard-source-endpoint-networking-configuration.js";
import {
  standardSourceEndpointProtocolConfigurationSchema,
  type StandardSourceEndpointProtocolConfiguration,
} from "./standard-source-endpoint-protocol-configuration.js";

export type StandardSourceEndpointConfiguration = {
  /** The name of the source endpoint. */
  name: string;
  /** Exactly one member is set. */
  sourceNetworkingConfiguration: StandardSourceEndpointNetworkingConfiguration;
  /** Exactly one member is set. */
  protocolConfiguration: StandardSourceEndpointProtocolConfiguration;
  /**
   * The networking type of the source endpoint. Valid values include the following: PUBLIC – The
   * source endpoint is publicly accessible. VPC – The source endpoint is in a virtual private cloud
   * (VPC).
   */
  sourceNetworkingType?: SourceNetworkingType;
  /**
   * The protocol used by the source endpoint. Valid values include the following: RTP – Real-time
   * Transport Protocol. RIST – Reliable Internet Stream Transport. SRT_CALLER – Secure Reliable
   * Transport (SRT) in caller mode. SRT_LISTENER – Secure Reliable Transport (SRT) in listener
   * mode.
   */
  protocol?: ProtocolStandardSourceEndpointConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardSourceEndpointConfigurationSchema: Schema<StandardSourceEndpointConfiguration> =
  s.object<StandardSourceEndpointConfiguration>(
    {
      name: s.string(),
      sourceNetworkingConfiguration: standardSourceEndpointNetworkingConfigurationSchema,
      protocolConfiguration: standardSourceEndpointProtocolConfigurationSchema,
      sourceNetworkingType: s.optional(s.lazy(() => sourceNetworkingTypeSchema)),
      protocol: s.optional(s.lazy(() => protocolStandardSourceEndpointConfigurationSchema)),
      _keysMap: {
        name: "Name",
        sourceNetworkingConfiguration: "SourceNetworkingConfiguration",
        protocolConfiguration: "ProtocolConfiguration",
        sourceNetworkingType: "SourceNetworkingType",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
