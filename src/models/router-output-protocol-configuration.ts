import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ristRouterOutputConfigurationSchema,
  type RistRouterOutputConfiguration,
} from "./rist-router-output-configuration.js";
import {
  rtmpPushRouterOutputConfigurationSchema,
  type RtmpPushRouterOutputConfiguration,
} from "./rtmp-push-router-output-configuration.js";
import {
  rtpRouterOutputConfigurationSchema,
  type RtpRouterOutputConfiguration,
} from "./rtp-router-output-configuration.js";
import {
  srtCallerRouterOutputConfigurationSchema,
  type SrtCallerRouterOutputConfiguration,
} from "./srt-caller-router-output-configuration.js";
import {
  srtListenerRouterOutputConfigurationSchema,
  type SrtListenerRouterOutputConfiguration,
} from "./srt-listener-router-output-configuration.js";

/** Exactly one member is set. */
export type RouterOutputProtocolConfiguration = {
  rist?: RistRouterOutputConfiguration;
  srtListener?: SrtListenerRouterOutputConfiguration;
  rtmpPush?: RtmpPushRouterOutputConfiguration;
  srtCaller?: SrtCallerRouterOutputConfiguration;
  rtp?: RtpRouterOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routerOutputProtocolConfigurationSchema: Schema<RouterOutputProtocolConfiguration> =
  s.object<RouterOutputProtocolConfiguration>(
    {
      rist: s.optional(s.lazy(() => ristRouterOutputConfigurationSchema)),
      srtListener: s.optional(s.lazy(() => srtListenerRouterOutputConfigurationSchema)),
      rtmpPush: s.optional(s.lazy(() => rtmpPushRouterOutputConfigurationSchema)),
      srtCaller: s.optional(s.lazy(() => srtCallerRouterOutputConfigurationSchema)),
      rtp: s.optional(s.lazy(() => rtpRouterOutputConfigurationSchema)),
      _keysMap: {
        rist: "Rist",
        srtListener: "SrtListener",
        rtmpPush: "RtmpPush",
        srtCaller: "SrtCaller",
        rtp: "Rtp",
      },
    },
    { additionalProperties: s.json() },
  );
