import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transportStreamProgramSchema, type TransportStreamProgram } from "./transport-stream-program.js";

export type TransportMediaInfo = {
  /** The list of transport stream programs in the current flow's source. */
  programs: TransportStreamProgram[];
  /** The transport stream ID (TSID) of the source, from the Program Association Table (PAT). */
  tsId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transportMediaInfoSchema: Schema<TransportMediaInfo> = s.object<TransportMediaInfo>(
  {
    programs: s.array(s.lazy(() => transportStreamProgramSchema)),
    tsId: s.optional(s.int()),
    _keysMap: {
      programs: "Programs",
      tsId: "TsId",
    },
  },
  { additionalProperties: s.json() },
);
