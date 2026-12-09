import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ristStandardDestinationEndpointConfigurationSchema,
  type RistStandardDestinationEndpointConfiguration,
} from "./rist-standard-destination-endpoint-configuration.js";
import {
  rtpStandardDestinationEndpointConfigurationSchema,
  type RtpStandardDestinationEndpointConfiguration,
} from "./rtp-standard-destination-endpoint-configuration.js";
import {
  srtCallerStandardDestinationEndpointConfigurationSchema,
  type SrtCallerStandardDestinationEndpointConfiguration,
} from "./srt-caller-standard-destination-endpoint-configuration.js";
import {
  srtListenerStandardDestinationEndpointConfigurationSchema,
  type SrtListenerStandardDestinationEndpointConfiguration,
} from "./srt-listener-standard-destination-endpoint-configuration.js";

/** Exactly one member is set. */
export type StandardDestinationEndpointProtocolConfiguration = {
  rist?: RistStandardDestinationEndpointConfiguration;
  srtListener?: SrtListenerStandardDestinationEndpointConfiguration;
  srtCaller?: SrtCallerStandardDestinationEndpointConfiguration;
  rtp?: RtpStandardDestinationEndpointConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardDestinationEndpointProtocolConfigurationSchema: Schema<StandardDestinationEndpointProtocolConfiguration> =
  s.object<StandardDestinationEndpointProtocolConfiguration>(
    {
      rist: s.optional(s.lazy(() => ristStandardDestinationEndpointConfigurationSchema)),
      srtListener: s.optional(s.lazy(() => srtListenerStandardDestinationEndpointConfigurationSchema)),
      srtCaller: s.optional(s.lazy(() => srtCallerStandardDestinationEndpointConfigurationSchema)),
      rtp: s.optional(s.lazy(() => rtpStandardDestinationEndpointConfigurationSchema)),
      _keysMap: {
        rist: "Rist",
        srtListener: "SrtListener",
        srtCaller: "SrtCaller",
        rtp: "Rtp",
      },
    },
    { additionalProperties: s.json() },
  );
