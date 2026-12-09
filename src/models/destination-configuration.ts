import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interfaceSchema, type Interface } from "./interface.js";

export type DestinationConfiguration = {
  /** The IP address where you want MediaConnect to send contents of the media stream. */
  destinationIp: string;
  /**
   * The port that you want MediaConnect to use when it distributes the media stream to the output.
   */
  destinationPort: number;
  interface: Interface;
  /**
   * The IP address that the receiver requires in order to establish a connection with the flow.
   * This value is represented by the elastic network interface IP address of the VPC. This field
   * applies only to outputs that use the CDI or ST 2110 JPEG XS or protocol.
   */
  outboundIp: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationConfigurationSchema: Schema<DestinationConfiguration> =
  s.object<DestinationConfiguration>(
    {
      destinationIp: s.string(),
      destinationPort: s.int(),
      interface: interfaceSchema,
      outboundIp: s.string(),
      _keysMap: {
        destinationIp: "DestinationIp",
        destinationPort: "DestinationPort",
        interface: "Interface",
        outboundIp: "OutboundIp",
      },
    },
    { additionalProperties: s.json() },
  );
