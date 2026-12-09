import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetRouterNetworkInterfaceErrorSchema,
  type BatchGetRouterNetworkInterfaceError,
} from "./batch-get-router-network-interface-error.js";
import { routerNetworkInterfaceSchema, type RouterNetworkInterface } from "./router-network-interface.js";

export type BatchGetRouterNetworkInterfaceResponse = {
  /** An array of router network interfaces that were successfully retrieved. */
  routerNetworkInterfaces: RouterNetworkInterface[];
  /** An array of errors that occurred when retrieving the requested router network interfaces. */
  errors: BatchGetRouterNetworkInterfaceError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRouterNetworkInterfaceResponseSchema: Schema<BatchGetRouterNetworkInterfaceResponse> =
  s.object<BatchGetRouterNetworkInterfaceResponse>(
    {
      routerNetworkInterfaces: s.array(s.lazy(() => routerNetworkInterfaceSchema)),
      errors: s.array(s.lazy(() => batchGetRouterNetworkInterfaceErrorSchema)),
      _keysMap: {
        routerNetworkInterfaces: "RouterNetworkInterfaces",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
