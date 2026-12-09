import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listedRouterNetworkInterfaceSchema,
  type ListedRouterNetworkInterface,
} from "./listed-router-network-interface.js";

export type ListRouterNetworkInterfacesResponse = {
  /** The summary information for the retrieved router network interfaces. */
  routerNetworkInterfaces: ListedRouterNetworkInterface[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRouterNetworkInterfacesResponseSchema: Schema<ListRouterNetworkInterfacesResponse> =
  s.object<ListRouterNetworkInterfacesResponse>(
    {
      routerNetworkInterfaces: s.array(s.lazy(() => listedRouterNetworkInterfaceSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routerNetworkInterfaces: "RouterNetworkInterfaces",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
