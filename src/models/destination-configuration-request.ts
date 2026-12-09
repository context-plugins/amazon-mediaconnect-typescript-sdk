import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interfaceRequestSchema, type InterfaceRequest } from "./interface-request.js";

export type DestinationConfigurationRequest = {
  /** The IP address where you want MediaConnect to send contents of the media stream. */
  destinationIp: string;
  /**
   * The port that you want MediaConnect to use when it distributes the media stream to the output.
   */
  destinationPort: number;
  interface: InterfaceRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationConfigurationRequestSchema: Schema<DestinationConfigurationRequest> =
  s.object<DestinationConfigurationRequest>(
    {
      destinationIp: s.string(),
      destinationPort: s.int(),
      interface: interfaceRequestSchema,
      _keysMap: {
        destinationIp: "DestinationIp",
        destinationPort: "DestinationPort",
        interface: "Interface",
      },
    },
    { additionalProperties: s.json() },
  );
