import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerOutputMessageSchema, type RouterOutputMessage } from "./router-output-message.js";
import {
  stateRouterOutputSourceEndpointAssociatedResourceDetailsSchema,
  type StateRouterOutputSourceEndpointAssociatedResourceDetails,
} from "./state-router-output-source-endpoint-associated-resource-details.js";

export type RouterOutputSourceEndpointAssociatedResourceDetails = {
  /** The name of the router output. */
  name: string;
  /** The maximum bitrate of the router output, in bits per second. */
  maximumBitrate: number;
  /** The state of the router output. */
  state: StateRouterOutputSourceEndpointAssociatedResourceDetails;
  /** The status messages for the router output. */
  messages: RouterOutputMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputSourceEndpointAssociatedResourceDetailsSchema: Schema<RouterOutputSourceEndpointAssociatedResourceDetails> =
  s.object<RouterOutputSourceEndpointAssociatedResourceDetails>(
    {
      name: s.string(),
      maximumBitrate: s.int(),
      state: stateRouterOutputSourceEndpointAssociatedResourceDetailsSchema,
      messages: s.array(s.lazy(() => routerOutputMessageSchema)),
      _keysMap: {
        name: "Name",
        maximumBitrate: "MaximumBitrate",
        state: "State",
        messages: "Messages",
      },
    },
    { additionalProperties: s.json() },
  );
