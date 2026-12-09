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
import {
  srtCallerRouterInputConfigurationSchema,
  type SrtCallerRouterInputConfiguration,
} from "./srt-caller-router-input-configuration.js";
import {
  srtListenerRouterInputConfigurationSchema,
  type SrtListenerRouterInputConfiguration,
} from "./srt-listener-router-input-configuration.js";

/** Exactly one member is set. */
export type FailoverRouterInputProtocolConfiguration = {
  rist?: RistRouterInputConfiguration;
  srtListener?: SrtListenerRouterInputConfiguration;
  srtCaller?: SrtCallerRouterInputConfiguration;
  rtp?: RtpRouterInputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverRouterInputProtocolConfigurationSchema: Schema<FailoverRouterInputProtocolConfiguration> =
  s.object<FailoverRouterInputProtocolConfiguration>(
    {
      rist: s.optional(s.lazy(() => ristRouterInputConfigurationSchema)),
      srtListener: s.optional(s.lazy(() => srtListenerRouterInputConfigurationSchema)),
      srtCaller: s.optional(s.lazy(() => srtCallerRouterInputConfigurationSchema)),
      rtp: s.optional(s.lazy(() => rtpRouterInputConfigurationSchema)),
      _keysMap: {
        rist: "Rist",
        srtListener: "SrtListener",
        srtCaller: "SrtCaller",
        rtp: "Rtp",
      },
    },
    { additionalProperties: s.json() },
  );
