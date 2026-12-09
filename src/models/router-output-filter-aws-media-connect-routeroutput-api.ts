import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outputTypeRouterOutputFilterSchema,
  type OutputTypeRouterOutputFilter,
} from "./output-type-router-output-filter.js";
import {
  routingScopeRouterOutputFilterSchema,
  type RoutingScopeRouterOutputFilter,
} from "./routing-scope-router-output-filter.js";

/** Exactly one member is set. */
export type RouterOutputFilterAwsMediaConnectRouteroutputApi = {
  /** The AWS Regions of the router outputs to include in the filter. */
  regionNames?: string[];
  /**
   * The Amazon Resource Names (ARNs) of the network interfaces associated with the router outputs
   * to include in the filter.
   */
  networkInterfaceArns?: string[];
  /** Filter criteria to list router outputs based on their routing scope. */
  routingScopes?: RoutingScopeRouterOutputFilter[];
  /** The types of router outputs to include in the filter. */
  outputTypes?: OutputTypeRouterOutputFilter[];
  /** The ARNs of the router inputs associated with the router outputs to include in the filter. */
  routedInputArns?: string[];
  /** The names of the router outputs to include in the filter. */
  nameContains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputFilterAwsMediaConnectRouteroutputApiSchema: Schema<RouterOutputFilterAwsMediaConnectRouteroutputApi> =
  s.object<RouterOutputFilterAwsMediaConnectRouteroutputApi>(
    {
      regionNames: s.optional(s.array(s.string())),
      networkInterfaceArns: s.optional(s.array(s.string())),
      routingScopes: s.optional(s.array(s.lazy(() => routingScopeRouterOutputFilterSchema))),
      outputTypes: s.optional(s.array(s.lazy(() => outputTypeRouterOutputFilterSchema))),
      routedInputArns: s.optional(s.array(s.string())),
      nameContains: s.optional(s.array(s.string())),
      _keysMap: {
        regionNames: "RegionNames",
        networkInterfaceArns: "NetworkInterfaceArns",
        routingScopes: "RoutingScopes",
        outputTypes: "OutputTypes",
        routedInputArns: "RoutedInputArns",
        nameContains: "NameContains",
      },
    },
    { additionalProperties: s.json() },
  );
