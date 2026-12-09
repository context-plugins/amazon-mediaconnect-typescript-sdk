import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addFlowSourcesResponseSchema,
  type AddFlowSourcesResponse,
} from "../models/add-flow-sources-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  removeFlowSourceResponseSchema,
  type RemoveFlowSourceResponse,
} from "../models/remove-flow-source-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateFlowSourceResponseSchema,
  type UpdateFlowSourceResponse,
} from "../models/update-flow-source-response.js";
import {
  v1FlowsSourceRequestUpdateFlowSourceSchema,
  type V1FlowsSourceRequestUpdateFlowSource,
} from "../models/v1-flows-source-request-update-flow-source.js";
import { v1FlowsSourceRequestSchema, type V1FlowsSourceRequest } from "../models/v1-flows-source-request.js";
import type { Servers } from "../servers.js";

export class SourceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Flow Sources
   *
   * @remarks
   * Adds sources to a flow.
   *
   * @returns Success
   *
   * @throws {@link SourceApi.AddFlowSources2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowSources2(
    request: SourceApi.AddFlowSources2Request,
    options?: RequestOptions,
  ): ApiPromise<AddFlowSourcesResponse, SourceApi.AddFlowSources2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsSourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowSourcesResponseSchema },
        errorFactory: SourceApi.AddFlowSources2Error,
      },
      options,
    );
  }

  /**
   * Remove Flow Source
   *
   * @remarks
   * Removes a source from an existing flow. This request can be made only if there is more than one
   * source on the flow.
   *
   * @returns Success
   *
   * @throws {@link SourceApi.RemoveFlowSource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowSource2(
    request: SourceApi.RemoveFlowSource2Request,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowSourceResponse, SourceApi.RemoveFlowSource2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source/{SourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "SourceArn", value: request.sourceArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowSourceResponseSchema },
        errorFactory: SourceApi.RemoveFlowSource2Error,
      },
      options,
    );
  }

  /**
   * Update Flow Source
   *
   * @remarks
   * Updates the source of a flow. Because UpdateFlowSources and UpdateFlow are separate operations,
   * you can't change both the source type AND the flow size in a single request. If you have a
   * MEDIUM flow and you want to change the flow source to NDI®: First, use the UpdateFlow operation
   * to upgrade the flow size to LARGE. After that, you can then use the UpdateFlowSource operation
   * to configure the NDI source. If you're switching from an NDI source to a transport stream (TS)
   * source and want to downgrade the flow size: First, use the UpdateFlowSource operation to change
   * the flow source type. After that, you can then use the UpdateFlow operation to downgrade the
   * flow size to MEDIUM.
   *
   * @returns Success
   *
   * @throws {@link SourceApi.UpdateFlowSource2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFlowSource2(
    request: SourceApi.UpdateFlowSource2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateFlowSourceResponse, SourceApi.UpdateFlowSource2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source/{SourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "SourceArn", value: request.sourceArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsSourceRequestUpdateFlowSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFlowSourceResponseSchema },
        errorFactory: SourceApi.UpdateFlowSource2Error,
      },
      options,
    );
  }
}

export namespace SourceApi {
  export type AddFlowSources2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    body?: V1FlowsSourceRequest;
  };

  export class AddFlowSources2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowSources2Error> = [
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

  export type RemoveFlowSource2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to remove a source from. */
    flowArn: string;
    /** The ARN of the source that you want to remove. */
    sourceArn: string;
  };

  export class RemoveFlowSource2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowSource2Error> = [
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

  export type UpdateFlowSource2Request = {
    /** The ARN of the flow that you want to update. */
    flowArn: string;
    /** The ARN of the source that you want to update. */
    sourceArn: string;
    body?: V1FlowsSourceRequestUpdateFlowSource;
  };

  export class UpdateFlowSource2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFlowSource2Error> = [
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
