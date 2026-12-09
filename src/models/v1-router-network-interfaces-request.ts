import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerNetworkInterfaceFilterSchema,
  type RouterNetworkInterfaceFilter,
} from "./router-network-interface-filter.js";

export type V1RouterNetworkInterfacesRequest = {
  /** The filters to apply when retrieving the list of router network interfaces. */
  filters?: RouterNetworkInterfaceFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RouterNetworkInterfacesRequestSchema: Schema<V1RouterNetworkInterfacesRequest> =
  s.object<V1RouterNetworkInterfacesRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => routerNetworkInterfaceFilterSchema))),
      _keysMap: {
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
