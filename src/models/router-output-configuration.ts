import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mediaConnectFlowRouterOutputConfigurationSchema,
  type MediaConnectFlowRouterOutputConfiguration,
} from "./media-connect-flow-router-output-configuration.js";
import {
  mediaLiveInputRouterOutputConfigurationSchema,
  type MediaLiveInputRouterOutputConfiguration,
} from "./media-live-input-router-output-configuration.js";
import {
  sourceEndpointRouterOutputConfigurationSchema,
  type SourceEndpointRouterOutputConfiguration,
} from "./source-endpoint-router-output-configuration.js";
import {
  standardRouterOutputConfigurationSchema,
  type StandardRouterOutputConfiguration,
} from "./standard-router-output-configuration.js";

/** Exactly one member is set. */
export type RouterOutputConfiguration = {
  standard?: StandardRouterOutputConfiguration;
  mediaConnectFlow?: MediaConnectFlowRouterOutputConfiguration;
  mediaLiveInput?: MediaLiveInputRouterOutputConfiguration;
  sourceEndpoint?: SourceEndpointRouterOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputConfigurationSchema: Schema<RouterOutputConfiguration> =
  s.object<RouterOutputConfiguration>(
    {
      standard: s.optional(s.lazy(() => standardRouterOutputConfigurationSchema)),
      mediaConnectFlow: s.optional(s.lazy(() => mediaConnectFlowRouterOutputConfigurationSchema)),
      mediaLiveInput: s.optional(s.lazy(() => mediaLiveInputRouterOutputConfigurationSchema)),
      sourceEndpoint: s.optional(s.lazy(() => sourceEndpointRouterOutputConfigurationSchema)),
      _keysMap: {
        standard: "Standard",
        mediaConnectFlow: "MediaConnectFlow",
        mediaLiveInput: "MediaLiveInput",
        sourceEndpoint: "SourceEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
