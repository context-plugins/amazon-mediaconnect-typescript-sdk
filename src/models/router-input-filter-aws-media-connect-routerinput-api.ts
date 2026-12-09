import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputTypeRouterInputFilterSchema,
  type InputTypeRouterInputFilter,
} from "./input-type-router-input-filter.js";
import {
  routingScopeRouterInputFilterSchema,
  type RoutingScopeRouterInputFilter,
} from "./routing-scope-router-input-filter.js";

/** Exactly one member is set. */
export type RouterInputFilterAwsMediaConnectRouterinputApi = {
  /** The names of the router inputs to include in the filter. */
  nameContains?: string[];
  /** The AWS Regions of the router inputs to include in the filter. */
  regionNames?: string[];
  /**
   * The Amazon Resource Names (ARNs) of the network interfaces associated with the router inputs to
   * include in the filter.
   */
  networkInterfaceArns?: string[];
  /** Filter criteria to list router inputs based on their routing scope (REGIONAL or GLOBAL). */
  routingScopes?: RoutingScopeRouterInputFilter[];
  /** The types of router inputs to include in the filter. */
  inputTypes?: InputTypeRouterInputFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputFilterAwsMediaConnectRouterinputApiSchema: Schema<RouterInputFilterAwsMediaConnectRouterinputApi> =
  s.object<RouterInputFilterAwsMediaConnectRouterinputApi>(
    {
      nameContains: s.optional(s.array(s.string())),
      regionNames: s.optional(s.array(s.string())),
      networkInterfaceArns: s.optional(s.array(s.string())),
      routingScopes: s.optional(s.array(s.lazy(() => routingScopeRouterInputFilterSchema))),
      inputTypes: s.optional(s.array(s.lazy(() => inputTypeRouterInputFilterSchema))),
      _keysMap: {
        nameContains: "NameContains",
        regionNames: "RegionNames",
        networkInterfaceArns: "NetworkInterfaceArns",
        routingScopes: "RoutingScopes",
        inputTypes: "InputTypes",
      },
    },
    { additionalProperties: s.json() },
  );
