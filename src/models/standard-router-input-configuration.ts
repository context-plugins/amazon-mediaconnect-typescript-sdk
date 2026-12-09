import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAwsMediaConnectOperationsApiSchema,
  type ProtocolAwsMediaConnectOperationsApi,
} from "./protocol-aws-media-connect-operations-api.js";
import {
  routerInputProtocolConfigurationSchema,
  type RouterInputProtocolConfiguration,
} from "./router-input-protocol-configuration.js";

export type StandardRouterInputConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the network interface associated with the standard router
   * input.
   */
  networkInterfaceArn: string;
  /** Exactly one member is set. */
  protocolConfiguration: RouterInputProtocolConfiguration;
  /** The protocol used by the standard router input. */
  protocol?: ProtocolAwsMediaConnectOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardRouterInputConfigurationSchema: Schema<StandardRouterInputConfiguration> =
  s.object<StandardRouterInputConfiguration>(
    {
      networkInterfaceArn: s.string(),
      protocolConfiguration: routerInputProtocolConfigurationSchema,
      protocol: s.optional(s.lazy(() => protocolAwsMediaConnectOperationsApiSchema)),
      _keysMap: {
        networkInterfaceArn: "NetworkInterfaceArn",
        protocolConfiguration: "ProtocolConfiguration",
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
