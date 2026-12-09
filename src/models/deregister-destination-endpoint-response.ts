import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterDestinationEndpointResponse = {
  /** The Amazon Resource Name (ARN) of the destination endpoint that was deregistered. */
  arn: string;
  /** The name of the destination endpoint that was deregistered. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterDestinationEndpointResponseSchema: Schema<DeregisterDestinationEndpointResponse> =
  s.object<DeregisterDestinationEndpointResponse>(
    {
      arn: s.string(),
      name: s.string(),
      _keysMap: {
        arn: "Arn",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
