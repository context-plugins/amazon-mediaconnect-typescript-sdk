import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ndiDiscoveryServerConfigSchema,
  type NdiDiscoveryServerConfig,
} from "./ndi-discovery-server-config.js";
import { ndiStateSchema, type NdiState } from "./ndi-state.js";

export type NdiConfig = {
  /**
   * A setting that controls whether NDI® sources or outputs can be used in the flow. The default
   * value is DISABLED. This value must be set as ENABLED for your flow to support NDI sources or
   * outputs.
   */
  ndiState?: NdiState;
  /**
   * A prefix for the names of the NDI sources that the flow creates. If a custom name isn't
   * specified, MediaConnect generates a unique 12-character ID as the prefix.
   */
  machineName?: string;
  /**
   * A list of up to three NDI discovery server configurations. While not required by the API, this
   * configuration is necessary for NDI functionality to work properly.
   */
  ndiDiscoveryServers?: NdiDiscoveryServerConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ndiConfigSchema: Schema<NdiConfig> = s.object<NdiConfig>(
  {
    ndiState: s.optional(s.lazy(() => ndiStateSchema)),
    machineName: s.optional(s.string()),
    ndiDiscoveryServers: s.optional(s.array(s.lazy(() => ndiDiscoveryServerConfigSchema))),
    _keysMap: {
      ndiState: "NdiState",
      machineName: "MachineName",
      ndiDiscoveryServers: "NdiDiscoveryServers",
    },
  },
  { additionalProperties: s.json() },
);
