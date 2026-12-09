import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcSourceEndpointNetworkingConfiguration = {
  /**
   * The IDs of the security groups to associate with the source endpoint. You can specify from 1 to
   * 5 security groups.
   */
  securityGroupIds: string[];
  /** The ID of the subnet to use for the source endpoint. */
  subnetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcSourceEndpointNetworkingConfigurationSchema: Schema<VpcSourceEndpointNetworkingConfiguration> =
  s.object<VpcSourceEndpointNetworkingConfiguration>(
    {
      securityGroupIds: s.array(s.string()),
      subnetId: s.string(),
      _keysMap: {
        securityGroupIds: "SecurityGroupIds",
        subnetId: "SubnetId",
      },
    },
    { additionalProperties: s.json() },
  );
