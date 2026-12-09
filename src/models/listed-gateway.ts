import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gatewayStateListedGatewaySchema,
  type GatewayStateListedGateway,
} from "./gateway-state-listed-gateway.js";

export type ListedGateway = {
  /** The Amazon Resource Name (ARN) of the gateway. */
  gatewayArn: string;
  /** The status of the gateway. */
  gatewayState: GatewayStateListedGateway;
  /** The name of the gateway. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listedGatewaySchema: Schema<ListedGateway> = s.object<ListedGateway>(
  {
    gatewayArn: s.string(),
    gatewayState: gatewayStateListedGatewaySchema,
    name: s.string(),
    _keysMap: {
      gatewayArn: "GatewayArn",
      gatewayState: "GatewayState",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
