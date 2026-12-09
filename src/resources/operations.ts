import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addFlowVpcInterfacesResponseSchema,
  type AddFlowVpcInterfacesResponse,
} from "../models/add-flow-vpc-interfaces-response.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchGetRouterInputResponseSchema,
  type BatchGetRouterInputResponse,
} from "../models/batch-get-router-input-response.js";
import {
  batchGetRouterNetworkInterfaceResponseSchema,
  type BatchGetRouterNetworkInterfaceResponse,
} from "../models/batch-get-router-network-interface-response.js";
import {
  batchGetRouterOutputResponseSchema,
  type BatchGetRouterOutputResponse,
} from "../models/batch-get-router-output-response.js";
import {
  batchGetSourceEndpointResponseSchema,
  type BatchGetSourceEndpointResponse,
} from "../models/batch-get-source-endpoint-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  connectEndpointsResponseSchema,
  type ConnectEndpointsResponse,
} from "../models/connect-endpoints-response.js";
import {
  describeFlowSourceMetadataResponseSchema,
  type DescribeFlowSourceMetadataResponse,
} from "../models/describe-flow-source-metadata-response.js";
import {
  describeFlowSourceThumbnailResponseSchema,
  type DescribeFlowSourceThumbnailResponse,
} from "../models/describe-flow-source-thumbnail-response.js";
import {
  disconnectEndpointsResponseSchema,
  type DisconnectEndpointsResponse,
} from "../models/disconnect-endpoints-response.js";
import { forbiddenExceptionSchema, type ForbiddenException } from "../models/forbidden-exception.js";
import {
  getRouterInputSourceMetadataResponseSchema,
  type GetRouterInputSourceMetadataResponse,
} from "../models/get-router-input-source-metadata-response.js";
import {
  getRouterInputThumbnailResponseSchema,
  type GetRouterInputThumbnailResponse,
} from "../models/get-router-input-thumbnail-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listRouterInputsResponseSchema,
  type ListRouterInputsResponse,
} from "../models/list-router-inputs-response.js";
import {
  listRouterNetworkInterfacesResponseSchema,
  type ListRouterNetworkInterfacesResponse,
} from "../models/list-router-network-interfaces-response.js";
import {
  listRouterOutputsResponseSchema,
  type ListRouterOutputsResponse,
} from "../models/list-router-outputs-response.js";
import {
  listSourceEndpointsResponseSchema,
  type ListSourceEndpointsResponse,
} from "../models/list-source-endpoints-response.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  removeFlowVpcInterfaceResponseSchema,
  type RemoveFlowVpcInterfaceResponse,
} from "../models/remove-flow-vpc-interface-response.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "../models/service-unavailable-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  updateBridgeStateResponseSchema,
  type UpdateBridgeStateResponse,
} from "../models/update-bridge-state-response.js";
import {
  v1BridgesStateRequestSchema,
  type V1BridgesStateRequest,
} from "../models/v1-bridges-state-request.js";
import {
  v1ConnectEndpointsRequestSchema,
  type V1ConnectEndpointsRequest,
} from "../models/v1-connect-endpoints-request.js";
import {
  v1DisconnectEndpointsRequestSchema,
  type V1DisconnectEndpointsRequest,
} from "../models/v1-disconnect-endpoints-request.js";
import {
  v1FlowsVpcInterfacesRequestSchema,
  type V1FlowsVpcInterfacesRequest,
} from "../models/v1-flows-vpc-interfaces-request.js";
import {
  v1RouterInputsRequestSchema,
  type V1RouterInputsRequest,
} from "../models/v1-router-inputs-request.js";
import {
  v1RouterNetworkInterfacesRequestSchema,
  type V1RouterNetworkInterfacesRequest,
} from "../models/v1-router-network-interfaces-request.js";
import {
  v1RouterOutputsRequestSchema,
  type V1RouterOutputsRequest,
} from "../models/v1-router-outputs-request.js";
import {
  v1SourceEndpointsRequestSchema,
  type V1SourceEndpointsRequest,
} from "../models/v1-source-endpoints-request.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Flow Vpc Interfaces
   *
   * @remarks
   * Adds VPC interfaces to a flow.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddFlowVpcInterfaces2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addFlowVpcInterfaces2(
    request: Operations.AddFlowVpcInterfaces2Request,
    options?: RequestOptions,
  ): ApiPromise<AddFlowVpcInterfacesResponse, Operations.AddFlowVpcInterfaces2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/vpcInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1FlowsVpcInterfacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: addFlowVpcInterfacesResponseSchema },
        errorFactory: Operations.AddFlowVpcInterfaces2Error,
      },
      options,
    );
  }

  /**
   * Batch Get Router Input
   *
   * @remarks
   * Retrieves information about multiple router inputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetRouterInputApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRouterInput(
    request: Operations.BatchGetRouterInputRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetRouterInputResponse, Operations.BatchGetRouterInputApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerInputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetRouterInputResponseSchema },
        errorFactory: Operations.BatchGetRouterInputApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Router Network Interface
   *
   * @remarks
   * Retrieves information about multiple router network interfaces in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetRouterNetworkInterfaceApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRouterNetworkInterface(
    request: Operations.BatchGetRouterNetworkInterfaceRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetRouterNetworkInterfaceResponse, Operations.BatchGetRouterNetworkInterfaceApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetRouterNetworkInterfaceResponseSchema },
        errorFactory: Operations.BatchGetRouterNetworkInterfaceApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Router Output
   *
   * @remarks
   * Retrieves information about multiple router outputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetRouterOutputApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRouterOutput(
    request: Operations.BatchGetRouterOutputRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetRouterOutputResponse, Operations.BatchGetRouterOutputApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerOutputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetRouterOutputResponseSchema },
        errorFactory: Operations.BatchGetRouterOutputApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Source Endpoint
   *
   * @remarks
   * Retrieves information about multiple source endpoints in a single request.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetSourceEndpointApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetSourceEndpoint(
    request: Operations.BatchGetSourceEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetSourceEndpointResponse, Operations.BatchGetSourceEndpointApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sourceEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "arns", value: request.arns, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: batchGetSourceEndpointResponseSchema },
        errorFactory: Operations.BatchGetSourceEndpointApiError,
      },
      options,
    );
  }

  /**
   * Connect Endpoints
   *
   * @remarks
   * Connects a source endpoint to a destination endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.ConnectEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  connectEndpoints(
    request: Operations.ConnectEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<ConnectEndpointsResponse, Operations.ConnectEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/connectEndpoints/{DestinationEndpointArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DestinationEndpointArn", value: request.destinationEndpointArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1ConnectEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: connectEndpointsResponseSchema },
        errorFactory: Operations.ConnectEndpointsError,
      },
      options,
    );
  }

  /**
   * Describe Flow Source Metadata
   *
   * @remarks
   * The DescribeFlowSourceMetadata API is used to view information about the flow's source
   * transport stream and programs. This API displays status messages about the flow's source as
   * well as details about the program's video, audio, and other data.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeFlowSourceMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFlowSourceMetadata(
    request: Operations.DescribeFlowSourceMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeFlowSourceMetadataResponse, Operations.DescribeFlowSourceMetadataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source-metadata"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeFlowSourceMetadataResponseSchema },
        errorFactory: Operations.DescribeFlowSourceMetadataError,
      },
      options,
    );
  }

  /**
   * Describe Flow Source Thumbnail
   *
   * @remarks
   * Describes the thumbnail for the flow source.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeFlowSourceThumbnailError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFlowSourceThumbnail(
    request: Operations.DescribeFlowSourceThumbnailRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeFlowSourceThumbnailResponse, Operations.DescribeFlowSourceThumbnailError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/source-thumbnail"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FlowArn", value: request.flowArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeFlowSourceThumbnailResponseSchema },
        errorFactory: Operations.DescribeFlowSourceThumbnailError,
      },
      options,
    );
  }

  /**
   * Disconnect Endpoints
   *
   * @remarks
   * Disconnects a source endpoint from a destination endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisconnectEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disconnectEndpoints(
    request: Operations.DisconnectEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<DisconnectEndpointsResponse, Operations.DisconnectEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/disconnectEndpoints/{DestinationEndpointArn}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DestinationEndpointArn", value: request.destinationEndpointArn, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1DisconnectEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disconnectEndpointsResponseSchema },
        errorFactory: Operations.DisconnectEndpointsError,
      },
      options,
    );
  }

  /**
   * Get Router Input Source Metadata
   *
   * @remarks
   * Retrieves detailed metadata information about a specific router input source, including stream
   * details and connection state.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRouterInputSourceMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRouterInputSourceMetadata(
    request: Operations.GetRouterInputSourceMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouterInputSourceMetadataResponse, Operations.GetRouterInputSourceMetadataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerInput/{Arn}/source-metadata"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouterInputSourceMetadataResponseSchema },
        errorFactory: Operations.GetRouterInputSourceMetadataError,
      },
      options,
    );
  }

  /**
   * Get Router Input Thumbnail
   *
   * @remarks
   * Retrieves the thumbnail for a router input in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRouterInputThumbnailError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRouterInputThumbnail(
    request: Operations.GetRouterInputThumbnailRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRouterInputThumbnailResponse, Operations.GetRouterInputThumbnailError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/routerInput/{Arn}/thumbnail"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRouterInputThumbnailResponseSchema },
        errorFactory: Operations.GetRouterInputThumbnailError,
      },
      options,
    );
  }

  /**
   * List Router Inputs
   *
   * @remarks
   * Retrieves a list of router inputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRouterInputsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRouterInputs(
    request: Operations.ListRouterInputsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRouterInputsResponse, Operations.ListRouterInputsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerInputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterInputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRouterInputsResponseSchema },
        errorFactory: Operations.ListRouterInputsError,
      },
      options,
    );
  }

  /**
   * List Router Network Interfaces
   *
   * @remarks
   * Retrieves a list of router network interfaces in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRouterNetworkInterfacesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRouterNetworkInterfaces(
    request: Operations.ListRouterNetworkInterfacesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRouterNetworkInterfacesResponse, Operations.ListRouterNetworkInterfacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerNetworkInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterNetworkInterfacesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRouterNetworkInterfacesResponseSchema },
        errorFactory: Operations.ListRouterNetworkInterfacesError,
      },
      options,
    );
  }

  /**
   * List Router Outputs
   *
   * @remarks
   * Retrieves a list of router outputs in AWS Elemental MediaConnect.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRouterOutputsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRouterOutputs(
    request: Operations.ListRouterOutputsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListRouterOutputsResponse, Operations.ListRouterOutputsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/routerOutputs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1RouterOutputsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listRouterOutputsResponseSchema },
        errorFactory: Operations.ListRouterOutputsError,
      },
      options,
    );
  }

  /**
   * List Source Endpoints
   *
   * @remarks
   * Retrieves a list of the source endpoints in your account. The results are paginated. Use the
   * NextToken value that's returned to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSourceEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSourceEndpoints(
    request: Operations.ListSourceEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSourceEndpointsResponse, Operations.ListSourceEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/sourceEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1SourceEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSourceEndpointsResponseSchema },
        errorFactory: Operations.ListSourceEndpointsError,
      },
      options,
    );
  }

  /**
   * Remove Flow Vpc Interface
   *
   * @remarks
   * Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface
   * that does not have a Source or Output associated with it. If the VPC interface is referenced by
   * a Source or Output, you must first delete or update the Source or Output to no longer reference
   * the VPC interface.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveFlowVpcInterface2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeFlowVpcInterface2(
    request: Operations.RemoveFlowVpcInterface2Request,
    options?: RequestOptions,
  ): ApiPromise<RemoveFlowVpcInterfaceResponse, Operations.RemoveFlowVpcInterface2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/flows/{FlowArn}/vpcInterfaces/{VpcInterfaceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "FlowArn", value: request.flowArn, schema: s.string() },
          { name: "VpcInterfaceName", value: request.vpcInterfaceName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: removeFlowVpcInterfaceResponseSchema },
        errorFactory: Operations.RemoveFlowVpcInterface2Error,
      },
      options,
    );
  }

  /**
   * Update Bridge State
   *
   * @remarks
   * Updates the bridge state.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateBridgeState2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonMediaconnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBridgeState2(
    request: Operations.UpdateBridgeState2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateBridgeStateResponse, Operations.UpdateBridgeState2Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v1/bridges/{BridgeArn}/state"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "BridgeArn", value: request.bridgeArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1BridgesStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBridgeStateResponseSchema },
        errorFactory: Operations.UpdateBridgeState2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AddFlowVpcInterfaces2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to update. */
    flowArn: string;
    body?: V1FlowsVpcInterfacesRequest;
  };

  export class AddFlowVpcInterfaces2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddFlowVpcInterfaces2Error> = [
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

  export type BatchGetRouterInputRequest = {
    /**
     * The Amazon Resource Names (ARNs) of the router inputs you want to retrieve information about.
     */
    arns: string[];
  };

  export class BatchGetRouterInputApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRouterInputApiError> = [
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

  export type BatchGetRouterNetworkInterfaceRequest = {
    /**
     * The Amazon Resource Names (ARNs) of the router network interfaces you want to retrieve
     * information about.
     */
    arns: string[];
  };

  export class BatchGetRouterNetworkInterfaceApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRouterNetworkInterfaceApiError> = [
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

  export type BatchGetRouterOutputRequest = {
    /**
     * The Amazon Resource Names (ARNs) of the router outputs you want to retrieve information
     * about.
     */
    arns: string[];
  };

  export class BatchGetRouterOutputApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRouterOutputApiError> = [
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

  export type BatchGetSourceEndpointRequest = {
    /**
     * The Amazon Resource Names (ARNs) of one or more source endpoints to retrieve. You can specify
     * from 1 to 20 ARNs.
     */
    arns: string[];
  };

  export class BatchGetSourceEndpointApiError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetSourceEndpointApiError> = [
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

  export type ConnectEndpointsRequest = {
    /** The Amazon Resource Name (ARN) of the destination endpoint to connect. */
    destinationEndpointArn: string;
    body?: V1ConnectEndpointsRequest;
  };

  export class ConnectEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConnectEndpointsError> = [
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

  export type DescribeFlowSourceMetadataRequest = {
    /** The Amazon Resource Name (ARN) of the flow. */
    flowArn: string;
  };

  export class DescribeFlowSourceMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlowSourceMetadataError> = [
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

  export type DescribeFlowSourceThumbnailRequest = {
    /** The Amazon Resource Name (ARN) of the flow. */
    flowArn: string;
  };

  export class DescribeFlowSourceThumbnailError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlowSourceThumbnailError> = [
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

  export type DisconnectEndpointsRequest = {
    /** The Amazon Resource Name (ARN) of the destination endpoint to disconnect. */
    destinationEndpointArn: string;
    body?: V1DisconnectEndpointsRequest;
  };

  export class DisconnectEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectEndpointsError> = [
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

  export type GetRouterInputSourceMetadataRequest = {
    /** The Amazon Resource Name (ARN) of the router input to retrieve metadata for. */
    arn: string;
  };

  export class GetRouterInputSourceMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouterInputSourceMetadataError> = [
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

  export type GetRouterInputThumbnailRequest = {
    /** The Amazon Resource Name (ARN) of the router input that you want to see a thumbnail of. */
    arn: string;
  };

  export class GetRouterInputThumbnailError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRouterInputThumbnailError> = [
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

  export type ListRouterInputsRequest = {
    /** The maximum number of router inputs to return in the response. */
    maxResults?: number;
    /** A token used to retrieve the next page of results. */
    nextToken?: string;
    body?: V1RouterInputsRequest;
  };

  export class ListRouterInputsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRouterInputsError> = [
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

  export type ListRouterNetworkInterfacesRequest = {
    /** The maximum number of router network interfaces to return in the response. */
    maxResults?: number;
    /** A token used to retrieve the next page of results. */
    nextToken?: string;
    body?: V1RouterNetworkInterfacesRequest;
  };

  export class ListRouterNetworkInterfacesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRouterNetworkInterfacesError> = [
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

  export type ListRouterOutputsRequest = {
    /** The maximum number of router outputs to return in the response. */
    maxResults?: number;
    /** A token used to retrieve the next page of results. */
    nextToken?: string;
    body?: V1RouterOutputsRequest;
  };

  export class ListRouterOutputsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRouterOutputsError> = [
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

  export type ListSourceEndpointsRequest = {
    /**
     * The maximum number of results to return in a single request. The valid range is 1 to 100. If
     * you don't specify a value, the service returns up to 100 results.
     */
    maxResults?: number;
    /**
     * The token that identifies the next page of results to return. Use the token that a previous
     * request returned.
     */
    nextToken?: string;
    body?: V1SourceEndpointsRequest;
  };

  export class ListSourceEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSourceEndpointsError> = [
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

  export type RemoveFlowVpcInterface2Request = {
    /** The Amazon Resource Name (ARN) of the flow that you want to remove a VPC interface from. */
    flowArn: string;
    /** The name of the VPC interface that you want to remove. */
    vpcInterfaceName: string;
  };

  export class RemoveFlowVpcInterface2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFlowVpcInterface2Error> = [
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

  export type UpdateBridgeState2Request = {
    /** The Amazon Resource Name (ARN) of the bridge that you want to update the state of. */
    bridgeArn: string;
    body?: V1BridgesStateRequest;
  };

  export class UpdateBridgeState2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"forbiddenException", ForbiddenException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceUnavailableException", ServiceUnavailableException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBridgeState2Error> = [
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
