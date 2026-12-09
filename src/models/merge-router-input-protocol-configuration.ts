import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ristRouterInputConfigurationSchema,
  type RistRouterInputConfiguration,
} from "./rist-router-input-configuration.js";
import {
  rtpRouterInputConfigurationSchema,
  type RtpRouterInputConfiguration,
} from "./rtp-router-input-configuration.js";

/** Exactly one member is set. */
export type MergeRouterInputProtocolConfiguration = {
  rtp?: RtpRouterInputConfiguration;
  rist?: RistRouterInputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeRouterInputProtocolConfigurationSchema: Schema<MergeRouterInputProtocolConfiguration> =
  s.object<MergeRouterInputProtocolConfiguration>(
    {
      rtp: s.optional(s.lazy(() => rtpRouterInputConfigurationSchema)),
      rist: s.optional(s.lazy(() => ristRouterInputConfigurationSchema)),
      _keysMap: {
        rtp: "Rtp",
        rist: "Rist",
      },
    },
    { additionalProperties: s.json() },
  );
