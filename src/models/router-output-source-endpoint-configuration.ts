import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouterOutputSourceEndpointConfiguration = {
  /** The Amazon Resource Name (ARN) of the router output that the source endpoint represents. */
  routerOutputArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputSourceEndpointConfigurationSchema: Schema<RouterOutputSourceEndpointConfiguration> =
  s.object<RouterOutputSourceEndpointConfiguration>(
    {
      routerOutputArn: s.string(),
      _keysMap: {
        routerOutputArn: "RouterOutputArn",
      },
    },
    { additionalProperties: s.json() },
  );
