import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createGatewayResponseSchema,
  type CreateGatewayResponse,
} from "../models/create-gateway-response.js";
import {
  createGateway420ExceptionSchema,
  type CreateGateway420Exception,
} from "../models/create-gateway420-exception.js";
import {
  deleteGatewayResponseSchema,
  type DeleteGatewayResponse,
} from "../models/delete-gateway-response.js";
import {
  describeGatewayResponseSchema,
  type DescribeGatewayResponse,
} from "../models/describe-gateway-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listGatewaysResponseSchema, type ListGatewaysResponse } from "../models/list-gateways-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { v1GatewaysRequestSchema, type V1GatewaysRequest } from "../models/v1-gateways-request.js";
import type { Servers } from "../servers.js";

export class Gateways {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Gateway
   *
   * @remarks
   * Creates a new gateway. The request must include at least one network (up to four).
   *
   * @returns Success
   *
   * @throws {@link Gateways.CreateGatewayError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGateway(
    request: Gateways.CreateGatewayRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateGatewayResponse, Gateways.CreateGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/gateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1GatewaysRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGatewayResponseSchema },
        errorFactory: Gateways.CreateGatewayError,
      },
      options,
    );
  }

  /**
   * Delete Gateway
   *
   * @remarks
   * Deletes a gateway. Before you can delete a gateway, you must deregister its instances and
   * delete its bridges.
   *
   * @returns Success
   *
   * @throws {@link Gateways.DeleteGatewayError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGateway(
    request: Gateways.DeleteGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteGatewayResponse, Gateways.DeleteGatewayError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/gateways/{GatewayArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GatewayArn", value: request.gatewayArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteGatewayResponseSchema },
        errorFactory: Gateways.DeleteGatewayError,
      },
      options,
    );
  }

  /**
   * Describe Gateway
   *
   * @remarks
   * Displays the details of a gateway. The response includes the gateway Amazon Resource Name
   * (ARN), name, and CIDR blocks, as well as details about the networks.
   *
   * @returns Success
   *
   * @throws {@link Gateways.DescribeGatewayError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGateway(
    request: Gateways.DescribeGatewayRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeGatewayResponse, Gateways.DescribeGatewayError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/gateways/{GatewayArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GatewayArn", value: request.gatewayArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeGatewayResponseSchema },
        errorFactory: Gateways.DescribeGatewayError,
      },
      options,
    );
  }

  /**
   * List Gateways
   *
   * @remarks
   * Displays a list of gateways that are associated with this account. This request returns a
   * paginated result.
   *
   * @returns Success
   *
   * @throws {@link Gateways.ListGatewaysError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGateways(
    request: Gateways.ListGatewaysRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGatewaysResponse, Gateways.ListGatewaysError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/gateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGatewaysResponseSchema },
        errorFactory: Gateways.ListGatewaysError,
      },
      options,
    );
  }
}

export namespace Gateways {
  export type CreateGatewayRequest = {
    body?: V1GatewaysRequest;
  };

  export class CreateGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"createGateway420Exception", CreateGateway420Exception>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGatewayError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 420,
        kind: "createGateway420Exception",
        decode: { kind: "json", schema: createGateway420ExceptionSchema },
      },
      { on: 403, kind: "forbiddenException", decode: { kind: "json", schema: forbiddenExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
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

  export type DeleteGatewayRequest = {
    /** The Amazon Resource Name (ARN) of the gateway that you want to delete. */
    gatewayArn: string;
  };

  export class DeleteGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGatewayError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type DescribeGatewayRequest = {
    /** The ARN of the gateway that you want to describe. */
    gatewayArn: string;
  };

  export class DescribeGatewayError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGatewayError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type ListGatewaysRequest = {
    /**
     * The maximum number of results to return per API request. For example, you submit a
     * ListGateways request with MaxResults set at 5. Although 20 items match your request, the
     * service returns no more than the first 5 items. (The service also returns a NextToken value
     * that you can use to fetch the next batch of results.) The service might return fewer results
     * than the MaxResults value. If MaxResults is not included in the request, the service defaults
     * to pagination with a maximum of 10 results per page.
     */
    maxResults?: number;
    /**
     * The token that identifies the batch of results that you want to see. For example, you submit
     * a ListGateways request with MaxResults set at 5. The service returns the first batch of
     * results (up to 5) and a NextToken value. To see the next batch of results, you can submit the
     * ListGateways request a second time and specify the NextToken value.
     */
    nextToken?: string;
  };

  export class ListGatewaysError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewaysError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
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
