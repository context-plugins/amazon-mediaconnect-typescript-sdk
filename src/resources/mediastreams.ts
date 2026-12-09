import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addFlowMediaStreamsResponseSchema,
  type AddFlowMediaStreamsResponse,
} from "../models/add-flow-media-streams-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  removeFlowMediaStreamResponseSchema,
  type RemoveFlowMediaStreamResponse,
} from "../models/remove-flow-media-stream-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateFlowMediaStreamResponseSchema,
  type UpdateFlowMediaStreamResponse,
} from "../models/update-flow-media-stream-response.js";
import {
  v1FlowsMediaStreamsRequestUpdateFlowMediaStreamSchema,
  type V1FlowsMediaStreamsRequestUpdateFlowMediaStream,
} from "../models/v1-flows-media-streams-request-update-flow-media-stream.js";
import {
  v1FlowsMediaStreamsRequestSchema,
  type V1FlowsMediaStreamsRequest,
} from "../models/v1-flows-media-streams-request.js";
import type { Servers } from "../servers.js";

export class Mediastreams {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Flow Media Streams
   *
   * @remarks
   * Adds media streams to an existing flow. After you add a media stream to a flow, you can
   * associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol.
   *
   * @returns Success
   *
   * @throws {@link Mediastreams.AddFlowMediaStreams2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowMediaStreams2(
    request: Mediastreams.AddFlowMediaStreams2Request,
    options?: RequestOptions,
  ): ApiPromise<AddFlowMediaStreamsResponse, Mediastreams.AddFlowMediaStreams2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/mediaStreams"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsMediaStreamsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowMediaStreamsResponseSchema },
        errorFactory: Mediastreams.AddFlowMediaStreams2Error,
      },
      options,
    );
  }

  /**
   * Remove Flow Media Stream
   *
   * @remarks
   * Removes a media stream from a flow. This action is only available if the media stream is not
   * associated with a source or output.
   *
   * @returns Success
   *
   * @throws {@link Mediastreams.RemoveFlowMediaStream2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowMediaStream2(
    request: Mediastreams.RemoveFlowMediaStream2Request,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowMediaStreamResponse, Mediastreams.RemoveFlowMediaStream2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "MediaStreamName", value: request.mediaStreamName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowMediaStreamResponseSchema },
        errorFactory: Mediastreams.RemoveFlowMediaStream2Error,
      },
      options,
    );
  }

  /**
   * Update Flow Media Stream
   *
   * @remarks
   * Updates an existing media stream.
   *
   * @returns Success
   *
   * @throws {@link Mediastreams.UpdateFlowMediaStream2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowMediaStream2(
    request: Mediastreams.UpdateFlowMediaStream2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowMediaStreamResponse, Mediastreams.UpdateFlowMediaStream2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/mediaStreams/{MediaStreamName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "MediaStreamName", value: request.mediaStreamName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsMediaStreamsRequestUpdateFlowMediaStreamSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowMediaStreamResponseSchema },
        errorFactory: Mediastreams.UpdateFlowMediaStream2Error,
      },
      options,
    );
  }
}

export namespace Mediastreams {
  export type AddFlowMediaStreams2Request = {
    /** The Amazon Resource Name (ARN) of the flow. */
    flowArn: string;
    body?: V1FlowsMediaStreamsRequest;
  };

  export class AddFlowMediaStreams2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowMediaStreams2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type RemoveFlowMediaStream2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    /** The name of the media stream that you want to remove. */
    mediaStreamName: string;
  };

  export class RemoveFlowMediaStream2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowMediaStream2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateFlowMediaStream2Request = {
    /**
     * The Amazon Resource Name (ARN) of the flow that is associated with the media stream that you
     * updated.
     */
    flowArn: string;
    /** The media stream that you updated. */
    mediaStreamName: string;
    body?: V1FlowsMediaStreamsRequestUpdateFlowMediaStream;
  };

  export class UpdateFlowMediaStream2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowMediaStream2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 503,
        kind: "serviceUnavailableException",
        decode: { kind: "json", schema: serviceUnavailableExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }
}
