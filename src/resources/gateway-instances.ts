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
  deregisterGatewayInstanceResponseSchema,
  type DeregisterGatewayInstanceResponse,
} from "../models/deregister-gateway-instance-response.js";
import {
  describeGatewayInstanceResponseSchema,
  type DescribeGatewayInstanceResponse,
} from "../models/describe-gateway-instance-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listGatewayInstancesResponseSchema,
  type ListGatewayInstancesResponse,
} from "../models/list-gateway-instances-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateGatewayInstanceResponseSchema,
  type UpdateGatewayInstanceResponse,
} from "../models/update-gateway-instance-response.js";
import {
  v1GatewayInstancesRequestSchema,
  type V1GatewayInstancesRequest,
} from "../models/v1-gateway-instances-request.js";
import type { Servers } from "../servers.js";

export class GatewayInstances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Gateway Instance
   *
   * @remarks
   * Deregisters an instance. Before you deregister an instance, all bridges running on the instance
   * must be stopped. If you want to deregister an instance without stopping the bridges, you must
   * use the --force option.
   *
   * @returns Success
   *
   * @throws {@link GatewayInstances.DeregisterGatewayInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterGatewayInstance(
    request: GatewayInstances.DeregisterGatewayInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeregisterGatewayInstanceResponse, GatewayInstances.DeregisterGatewayInstanceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/gateway-instances/{GatewayInstanceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GatewayInstanceArn", value: request.gatewayInstanceArn, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deregisterGatewayInstanceResponseSchema },
        errorFactory: GatewayInstances.DeregisterGatewayInstanceError,
      },
      options,
    );
  }

  /**
   * Describe Gateway Instance
   *
   * @remarks
   * Displays the details of an instance.
   *
   * @returns Success
   *
   * @throws {@link GatewayInstances.DescribeGatewayInstanceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGatewayInstance(
    request: GatewayInstances.DescribeGatewayInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeGatewayInstanceResponse, GatewayInstances.DescribeGatewayInstanceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/gateway-instances/{GatewayInstanceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GatewayInstanceArn", value: request.gatewayInstanceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeGatewayInstanceResponseSchema },
        errorFactory: GatewayInstances.DescribeGatewayInstanceError,
      },
      options,
    );
  }

  /**
   * List Gateway Instances
   *
   * @remarks
   * Displays a list of instances associated with the Amazon Web Services account. This request
   * returns a paginated result. You can use the filterArn property to display only the instances
   * associated with the selected Gateway Amazon Resource Name (ARN).
   *
   * @returns Success
   *
   * @throws {@link GatewayInstances.ListGatewayInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGatewayInstances(
    request: GatewayInstances.ListGatewayInstancesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListGatewayInstancesResponse, GatewayInstances.ListGatewayInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/gateway-instances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "filterArn", value: request.filterArn, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listGatewayInstancesResponseSchema },
        errorFactory: GatewayInstances.ListGatewayInstancesError,
      },
      options,
    );
  }

  /**
   * Update Gateway Instance
   *
   * @remarks
   * Updates an existing gateway instance.
   *
   * @returns Success
   *
   * @throws {@link GatewayInstances.UpdateGatewayInstanceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGatewayInstance(
    request: GatewayInstances.UpdateGatewayInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGatewayInstanceResponse, GatewayInstances.UpdateGatewayInstanceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/gateway-instances/{GatewayInstanceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "GatewayInstanceArn", value: request.gatewayInstanceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1GatewayInstancesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGatewayInstanceResponseSchema },
        errorFactory: GatewayInstances.UpdateGatewayInstanceError,
      },
      options,
    );
  }
}

export namespace GatewayInstances {
  export type DeregisterGatewayInstanceRequest = {
    /**
     * The Amazon Resource Name (ARN) of the gateway that contains the instance that you want to
     * deregister.
     */
    gatewayInstanceArn: string;
    /**
     * Force the deregistration of an instance. Force will deregister an instance, even if there are
     * bridges running on it.
     */
    force?: boolean;
  };

  export class DeregisterGatewayInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterGatewayInstanceError> = [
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

  export type DescribeGatewayInstanceRequest = {
    /** The Amazon Resource Name (ARN) of the gateway instance that you want to describe. */
    gatewayInstanceArn: string;
  };

  export class DescribeGatewayInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGatewayInstanceError> = [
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

  export type ListGatewayInstancesRequest = {
    /**
     * Filter the list results to display only the instances associated with the selected Gateway
     * ARN.
     */
    filterArn?: string;
    /**
     * The maximum number of results to return per API request. For example, you submit a
     * ListInstances request with MaxResults set at 5. Although 20 items match your request, the
     * service returns no more than the first 5 items. (The service also returns a NextToken value
     * that you can use to fetch the next batch of results.) The service might return fewer results
     * than the MaxResults value. If MaxResults is not included in the request, the service defaults
     * to pagination with a maximum of 10 results per page.
     */
    maxResults?: number;
    /**
     * The token that identifies the batch of results that you want to see. For example, you submit
     * a ListInstances request with MaxResults set at 5. The service returns the first batch of
     * results (up to 5) and a NextToken value. To see the next batch of results, you can submit the
     * ListInstances request a second time and specify the NextToken value.
     */
    nextToken?: string;
  };

  export class ListGatewayInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGatewayInstancesError> = [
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

  export type UpdateGatewayInstanceRequest = {
    /** The Amazon Resource Name (ARN) of the gateway instance that you want to update. */
    gatewayInstanceArn: string;
    body?: V1GatewayInstancesRequest;
  };

  export class UpdateGatewayInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGatewayInstanceError> = [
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
}
