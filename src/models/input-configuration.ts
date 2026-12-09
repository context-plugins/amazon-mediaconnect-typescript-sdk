import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interfaceSchema, type Interface } from "./interface.js";

export type InputConfiguration = {
  /** The IP address that the flow listens on for incoming content for a media stream. */
  inputIp: string;
  /** The port that the flow listens on for an incoming media stream. */
  inputPort: number;
  interface: Interface;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputConfigurationSchema: Schema<InputConfiguration> = s.object<InputConfiguration>(
  {
    inputIp: s.string(),
    inputPort: s.int(),
    interface: interfaceSchema,
    _keysMap: {
      inputIp: "InputIp",
      inputPort: "InputPort",
      interface: "Interface",
    },
  },
  { additionalProperties: s.json() },
);
