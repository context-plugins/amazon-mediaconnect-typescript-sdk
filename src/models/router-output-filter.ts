import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outputTypeRouterOutputFilterSchema,
  type OutputTypeRouterOutputFilter,
} from "./output-type-router-output-filter.js";
import {
  routingScopeVariantNxguixSchema,
  type RoutingScopeVariantNxguix,
} from "./routing-scope-variant-nxguix.js";

/** Exactly one member is set. */
export type RouterOutputFilter = {
  /** The AWS Regions of the router outputs to include in the filter. */
  regionNames?: string[];
  /**
   * The Amazon Resource Names (ARNs) of the network interfaces associated with the router outputs
   * to include in the filter.
   */
  networkInterfaceArns?: string[];
  /** Filter criteria to list router outputs based on their routing scope. */
  routingScopes?: RoutingScopeVariantNxguix[];
  /** The types of router outputs to include in the filter. */
  outputTypes?: OutputTypeRouterOutputFilter[];
  /** The ARNs of the router inputs associated with the router outputs to include in the filter. */
  routedInputArns?: string[];
  /** The names of the router outputs to include in the filter. */
  nameContains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputFilterSchema: Schema<RouterOutputFilter> = s.object<RouterOutputFilter>(
  {
    regionNames: s.optional(s.array(s.string())),
    networkInterfaceArns: s.optional(s.array(s.string())),
    routingScopes: s.optional(s.array(s.lazy(() => routingScopeVariantNxguixSchema))),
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
