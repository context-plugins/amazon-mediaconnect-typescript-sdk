import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routerInputMessageSchema, type RouterInputMessage } from "./router-input-message.js";
import {
  stateAwsMediaConnectDestinationendpointApiSchema,
  type StateAwsMediaConnectDestinationendpointApi,
} from "./state-aws-media-connect-destinationendpoint-api.js";

export type RouterInputDestinationEndpointAssociatedResourceDetails = {
  /** The name of the router input. */
  name: string;
  /** The maximum bitrate of the router input, in bits per second. */
  maximumBitrate: number;
  /** The state of the router input. */
  state: StateAwsMediaConnectDestinationendpointApi;
  /** The status messages for the router input. */
  messages: RouterInputMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputDestinationEndpointAssociatedResourceDetailsSchema: Schema<RouterInputDestinationEndpointAssociatedResourceDetails> =
  s.object<RouterInputDestinationEndpointAssociatedResourceDetails>(
    {
      name: s.string(),
      maximumBitrate: s.int(),
      state: stateAwsMediaConnectDestinationendpointApiSchema,
      messages: s.array(s.lazy(() => routerInputMessageSchema)),
      _keysMap: {
        name: "Name",
        maximumBitrate: "MaximumBitrate",
        state: "State",
        messages: "Messages",
      },
    },
    { additionalProperties: s.json() },
  );
