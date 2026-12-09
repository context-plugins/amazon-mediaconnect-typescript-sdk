import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerNetworkInterfaceSchema, type RouterNetworkInterface } from "./router-network-interface.js";

export type CreateRouterNetworkInterfaceResponse = {
  routerNetworkInterface: RouterNetworkInterface;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRouterNetworkInterfaceResponseSchema: Schema<CreateRouterNetworkInterfaceResponse> =
  s.object<CreateRouterNetworkInterfaceResponse>(
    {
      routerNetworkInterface: routerNetworkInterfaceSchema,
      _keysMap: {
        routerNetworkInterface: "RouterNetworkInterface",
      },
    },
    { additionalProperties: s.json() },
  );
