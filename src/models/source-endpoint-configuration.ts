import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routerOutputSourceEndpointConfigurationSchema,
  type RouterOutputSourceEndpointConfiguration,
} from "./router-output-source-endpoint-configuration.js";
import {
  standardSourceEndpointConfigurationSchema,
  type StandardSourceEndpointConfiguration,
} from "./standard-source-endpoint-configuration.js";

/** Exactly one member is set. */
export type SourceEndpointConfiguration = {
  standard?: StandardSourceEndpointConfiguration;
  routerOutput?: RouterOutputSourceEndpointConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceEndpointConfigurationSchema: Schema<SourceEndpointConfiguration> =
  s.object<SourceEndpointConfiguration>(
    {
      standard: s.optional(s.lazy(() => standardSourceEndpointConfigurationSchema)),
      routerOutput: s.optional(s.lazy(() => routerOutputSourceEndpointConfigurationSchema)),
      _keysMap: {
        standard: "Standard",
        routerOutput: "RouterOutput",
      },
    },
    { additionalProperties: s.json() },
  );
