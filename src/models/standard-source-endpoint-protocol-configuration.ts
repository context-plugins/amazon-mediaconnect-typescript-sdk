import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ristStandardSourceEndpointConfigurationSchema,
  type RistStandardSourceEndpointConfiguration,
} from "./rist-standard-source-endpoint-configuration.js";
import {
  rtpStandardSourceEndpointConfigurationSchema,
  type RtpStandardSourceEndpointConfiguration,
} from "./rtp-standard-source-endpoint-configuration.js";
import {
  srtCallerStandardSourceEndpointConfigurationSchema,
  type SrtCallerStandardSourceEndpointConfiguration,
} from "./srt-caller-standard-source-endpoint-configuration.js";
import {
  srtListenerStandardSourceEndpointConfigurationSchema,
  type SrtListenerStandardSourceEndpointConfiguration,
} from "./srt-listener-standard-source-endpoint-configuration.js";

/** Exactly one member is set. */
export type StandardSourceEndpointProtocolConfiguration = {
  rist?: RistStandardSourceEndpointConfiguration;
  srtListener?: SrtListenerStandardSourceEndpointConfiguration;
  srtCaller?: SrtCallerStandardSourceEndpointConfiguration;
  rtp?: RtpStandardSourceEndpointConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const standardSourceEndpointProtocolConfigurationSchema: Schema<StandardSourceEndpointProtocolConfiguration> =
  s.object<StandardSourceEndpointProtocolConfiguration>(
    {
      rist: s.optional(s.lazy(() => ristStandardSourceEndpointConfigurationSchema)),
      srtListener: s.optional(s.lazy(() => srtListenerStandardSourceEndpointConfigurationSchema)),
      srtCaller: s.optional(s.lazy(() => srtCallerStandardSourceEndpointConfigurationSchema)),
      rtp: s.optional(s.lazy(() => rtpStandardSourceEndpointConfigurationSchema)),
      _keysMap: {
        rist: "Rist",
        srtListener: "SrtListener",
        srtCaller: "SrtCaller",
        rtp: "Rtp",
      },
    },
    { additionalProperties: s.json() },
  );
