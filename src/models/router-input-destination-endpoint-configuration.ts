import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RouterInputDestinationEndpointConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the router input that the destination endpoint represents.
   */
  routerInputArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerInputDestinationEndpointConfigurationSchema: Schema<RouterInputDestinationEndpointConfiguration> =
  s.object<RouterInputDestinationEndpointConfiguration>(
    {
      routerInputArn: s.string(),
      _keysMap: {
        routerInputArn: "RouterInputArn",
      },
    },
    { additionalProperties: s.json() },
  );
