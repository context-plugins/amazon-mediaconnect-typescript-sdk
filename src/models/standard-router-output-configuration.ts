import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolStandardRouterOutputConfigurationSchema,
  type ProtocolStandardRouterOutputConfiguration,
} from "./protocol-standard-router-output-configuration.js";
import {
  routerOutputProtocolConfigurationSchema,
  type RouterOutputProtocolConfiguration,
} from "./router-output-protocol-configuration.js";

export type StandardRouterOutputConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the network interface associated with the standard router
   * output.
   */
  networkInterfaceArn: string;
  /** Exactly one member is set. */
  protocolConfiguration: RouterOutputProtocolConfiguration;
  /** The protocol used by the standard router output. */
  protocol?: ProtocolStandardRouterOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardRouterOutputConfigurationSchema: Schema<StandardRouterOutputConfiguration> =
  s.object<StandardRouterOutputConfiguration>(
    {
      networkInterfaceArn: s.string(),
      protocolConfiguration: routerOutputProtocolConfigurationSchema,
      protocol: s.optional(s.lazy(() => protocolStandardRouterOutputConfigurationSchema)),
      _keysMap: {
        networkInterfaceArn: "NetworkInterfaceArn",
        protocolConfiguration: "ProtocolConfiguration",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
