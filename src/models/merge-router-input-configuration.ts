import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mergeRouterInputProtocolConfigurationSchema,
  type MergeRouterInputProtocolConfiguration,
} from "./merge-router-input-protocol-configuration.js";

export type MergeRouterInputConfiguration = {
  /** The ARN of the network interface to use for this merge router input. */
  networkInterfaceArn: string;
  /**
   * A list of exactly two protocol configurations for the merge input sources. Both must use the
   * same protocol type.
   */
  protocolConfigurations: MergeRouterInputProtocolConfiguration[];
  /** The time window in milliseconds for merging the two input sources. */
  mergeRecoveryWindowMilliseconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeRouterInputConfigurationSchema: Schema<MergeRouterInputConfiguration> =
  s.object<MergeRouterInputConfiguration>(
    {
      networkInterfaceArn: s.string(),
      protocolConfigurations: s.array(s.lazy(() => mergeRouterInputProtocolConfigurationSchema)),
      mergeRecoveryWindowMilliseconds: s.int(),
      _keysMap: {
        networkInterfaceArn: "NetworkInterfaceArn",
        protocolConfigurations: "ProtocolConfigurations",
        mergeRecoveryWindowMilliseconds: "MergeRecoveryWindowMilliseconds",
      },
    },
    { additionalProperties: s.json() },
  );
