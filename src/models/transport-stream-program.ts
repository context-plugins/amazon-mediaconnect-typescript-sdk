import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transportStreamSchema, type TransportStream } from "./transport-stream.js";

export type TransportStreamProgram = {
  /**
   * The Program Clock Reference (PCR) Packet ID (PID) as it is reported in the Program Association
   * Table.
   */
  pcrPid: number;
  /** The program name as it is reported in the Program Association Table. */
  programName?: string;
  /** The program number as it is reported in the Program Association Table. */
  programNumber: number;
  /** The program Packet ID (PID) as it is reported in the Program Association Table. */
  programPid: number;
  /**
   * The list of elementary transport streams in the program. The list includes video, audio, and
   * data streams.
   */
  streams: TransportStream[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transportStreamProgramSchema: Schema<TransportStreamProgram> = s.object<TransportStreamProgram>(
  {
    pcrPid: s.int(),
    programName: s.optional(s.string()),
    programNumber: s.int(),
    programPid: s.int(),
    streams: s.array(s.lazy(() => transportStreamSchema)),
    _keysMap: {
      pcrPid: "PcrPid",
      programName: "ProgramName",
      programNumber: "ProgramNumber",
      programPid: "ProgramPid",
      streams: "Streams",
    },
  },
  { additionalProperties: s.json() },
);
