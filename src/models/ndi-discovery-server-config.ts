import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NdiDiscoveryServerConfig = {
  /** The unique network address of the NDI discovery server. */
  discoveryServerAddress: string;
  /** The port for the NDI discovery server. Defaults to 5959 if a custom port isn't specified. */
  discoveryServerPort?: number;
  /** The identifier for the Virtual Private Cloud (VPC) network interface used by the flow. */
  vpcInterfaceAdapter: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ndiDiscoveryServerConfigSchema: Schema<NdiDiscoveryServerConfig> =
  s.object<NdiDiscoveryServerConfig>(
    {
      discoveryServerAddress: s.string(),
      discoveryServerPort: s.optional(s.int()),
      vpcInterfaceAdapter: s.string(),
      _keysMap: {
        discoveryServerAddress: "DiscoveryServerAddress",
        discoveryServerPort: "DiscoveryServerPort",
        vpcInterfaceAdapter: "VpcInterfaceAdapter",
      },
    },
    { additionalProperties: s.json() },
  );
