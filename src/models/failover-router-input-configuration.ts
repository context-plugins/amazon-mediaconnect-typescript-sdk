import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failoverRouterInputProtocolConfigurationSchema,
  type FailoverRouterInputProtocolConfiguration,
} from "./failover-router-input-protocol-configuration.js";
import { sourcePriorityModeSchema, type SourcePriorityMode } from "./source-priority-mode.js";

export type FailoverRouterInputConfiguration = {
  /** The ARN of the network interface to use for this failover router input. */
  networkInterfaceArn: string;
  /**
   * A list of exactly two protocol configurations for the failover input sources. Both must use the
   * same protocol type.
   */
  protocolConfigurations: FailoverRouterInputProtocolConfiguration[];
  /** The mode for determining source priority in failover configurations. */
  sourcePriorityMode: SourcePriorityMode;
  /**
   * The index (0 or 1) that specifies which source in the protocol configurations list is currently
   * active. Used to control which of the two failover sources is currently selected. This field is
   * ignored when sourcePriorityMode is set to NO_PRIORITY
   */
  primarySourceIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverRouterInputConfigurationSchema: Schema<FailoverRouterInputConfiguration> =
  s.object<FailoverRouterInputConfiguration>(
    {
      networkInterfaceArn: s.string(),
      protocolConfigurations: s.array(s.lazy(() => failoverRouterInputProtocolConfigurationSchema)),
      sourcePriorityMode: sourcePriorityModeSchema,
      primarySourceIndex: s.optional(s.int()),
      _keysMap: {
        networkInterfaceArn: "NetworkInterfaceArn",
        protocolConfigurations: "ProtocolConfigurations",
        sourcePriorityMode: "SourcePriorityMode",
        primarySourceIndex: "PrimarySourceIndex",
      },
    },
    { additionalProperties: s.json() },
  );
