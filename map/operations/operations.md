<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 17 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addFlowVpcInterfaces2

- **Signature**: `addFlowVpcInterfaces2(request: Operations.AddFlowVpcInterfaces2Request, options?: RequestOptions): ApiPromise<AddFlowVpcInterfacesResponse, Operations.AddFlowVpcInterfaces2Error>`
- **Wire**: `POST /v1/flows/{FlowArn}/vpcInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddFlowVpcInterfacesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.AddFlowVpcInterfaces2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddFlowVpcInterfaces2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsVpcInterfacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsVpcInterfacesRequest` | `v1FlowsVpcInterfacesRequestSchema` | `src/models/v1-flows-vpc-interfaces-request.ts` |
| `AddFlowVpcInterfacesResponse` | `addFlowVpcInterfacesResponseSchema` | `src/models/add-flow-vpc-interfaces-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### batchGetRouterInput

- **Signature**: `batchGetRouterInput(request: Operations.BatchGetRouterInputRequest, options?: RequestOptions): ApiPromise<BatchGetRouterInputResponse, Operations.BatchGetRouterInputApiError>`
- **Wire**: `GET /v1/routerInputs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetRouterInputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.BatchGetRouterInputApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetRouterInputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetRouterInputResponse` | `batchGetRouterInputResponseSchema` | `src/models/batch-get-router-input-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### batchGetRouterNetworkInterface

- **Signature**: `batchGetRouterNetworkInterface(request: Operations.BatchGetRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise<BatchGetRouterNetworkInterfaceResponse, Operations.BatchGetRouterNetworkInterfaceApiError>`
- **Wire**: `GET /v1/routerNetworkInterfaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetRouterNetworkInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.BatchGetRouterNetworkInterfaceApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetRouterNetworkInterfaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetRouterNetworkInterfaceResponse` | `batchGetRouterNetworkInterfaceResponseSchema` | `src/models/batch-get-router-network-interface-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### batchGetRouterOutput

- **Signature**: `batchGetRouterOutput(request: Operations.BatchGetRouterOutputRequest, options?: RequestOptions): ApiPromise<BatchGetRouterOutputResponse, Operations.BatchGetRouterOutputApiError>`
- **Wire**: `GET /v1/routerOutputs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetRouterOutputResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.BatchGetRouterOutputApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetRouterOutputRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetRouterOutputResponse` | `batchGetRouterOutputResponseSchema` | `src/models/batch-get-router-output-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### batchGetSourceEndpoint

- **Signature**: `batchGetSourceEndpoint(request: Operations.BatchGetSourceEndpointRequest, options?: RequestOptions): ApiPromise<BatchGetSourceEndpointResponse, Operations.BatchGetSourceEndpointApiError>`
- **Wire**: `GET /v1/sourceEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetSourceEndpointResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.BatchGetSourceEndpointApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetSourceEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `arns` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetSourceEndpointResponse` | `batchGetSourceEndpointResponseSchema` | `src/models/batch-get-source-endpoint-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### connectEndpoints

- **Signature**: `connectEndpoints(request: Operations.ConnectEndpointsRequest, options?: RequestOptions): ApiPromise<ConnectEndpointsResponse, Operations.ConnectEndpointsError>`
- **Wire**: `PUT /v1/connectEndpoints/{DestinationEndpointArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ConnectEndpointsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.ConnectEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConnectEndpointsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `destinationEndpointArn` | `path` | `DestinationEndpointArn` | `string` | yes |
| `body` | `body` | — | `V1ConnectEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1ConnectEndpointsRequest` | `v1ConnectEndpointsRequestSchema` | `src/models/v1-connect-endpoints-request.ts` |
| `ConnectEndpointsResponse` | `connectEndpointsResponseSchema` | `src/models/connect-endpoints-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeFlowSourceMetadata

- **Signature**: `describeFlowSourceMetadata(request: Operations.DescribeFlowSourceMetadataRequest, options?: RequestOptions): ApiPromise<DescribeFlowSourceMetadataResponse, Operations.DescribeFlowSourceMetadataError>`
- **Wire**: `GET /v1/flows/{FlowArn}/source-metadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeFlowSourceMetadataResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.DescribeFlowSourceMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeFlowSourceMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFlowSourceMetadataResponse` | `describeFlowSourceMetadataResponseSchema` | `src/models/describe-flow-source-metadata-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeFlowSourceThumbnail

- **Signature**: `describeFlowSourceThumbnail(request: Operations.DescribeFlowSourceThumbnailRequest, options?: RequestOptions): ApiPromise<DescribeFlowSourceThumbnailResponse, Operations.DescribeFlowSourceThumbnailError>`
- **Wire**: `GET /v1/flows/{FlowArn}/source-thumbnail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeFlowSourceThumbnailResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.DescribeFlowSourceThumbnailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeFlowSourceThumbnailRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFlowSourceThumbnailResponse` | `describeFlowSourceThumbnailResponseSchema` | `src/models/describe-flow-source-thumbnail-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### disconnectEndpoints

- **Signature**: `disconnectEndpoints(request: Operations.DisconnectEndpointsRequest, options?: RequestOptions): ApiPromise<DisconnectEndpointsResponse, Operations.DisconnectEndpointsError>`
- **Wire**: `PUT /v1/disconnectEndpoints/{DestinationEndpointArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisconnectEndpointsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.DisconnectEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisconnectEndpointsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `destinationEndpointArn` | `path` | `DestinationEndpointArn` | `string` | yes |
| `body` | `body` | — | `V1DisconnectEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1DisconnectEndpointsRequest` | `v1DisconnectEndpointsRequestSchema` | `src/models/v1-disconnect-endpoints-request.ts` |
| `DisconnectEndpointsResponse` | `disconnectEndpointsResponseSchema` | `src/models/disconnect-endpoints-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getRouterInputSourceMetadata

- **Signature**: `getRouterInputSourceMetadata(request: Operations.GetRouterInputSourceMetadataRequest, options?: RequestOptions): ApiPromise<GetRouterInputSourceMetadataResponse, Operations.GetRouterInputSourceMetadataError>`
- **Wire**: `GET /v1/routerInput/{Arn}/source-metadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouterInputSourceMetadataResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.GetRouterInputSourceMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRouterInputSourceMetadataRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouterInputSourceMetadataResponse` | `getRouterInputSourceMetadataResponseSchema` | `src/models/get-router-input-source-metadata-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getRouterInputThumbnail

- **Signature**: `getRouterInputThumbnail(request: Operations.GetRouterInputThumbnailRequest, options?: RequestOptions): ApiPromise<GetRouterInputThumbnailResponse, Operations.GetRouterInputThumbnailError>`
- **Wire**: `GET /v1/routerInput/{Arn}/thumbnail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouterInputThumbnailResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.GetRouterInputThumbnailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRouterInputThumbnailRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouterInputThumbnailResponse` | `getRouterInputThumbnailResponseSchema` | `src/models/get-router-input-thumbnail-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listRouterInputs

- **Signature**: `listRouterInputs(request?: Operations.ListRouterInputsRequest, options?: RequestOptions): ApiPromise<ListRouterInputsResponse, Operations.ListRouterInputsError>`
- **Wire**: `POST /v1/routerInputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRouterInputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.ListRouterInputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRouterInputsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1RouterInputsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterInputsRequest` | `v1RouterInputsRequestSchema` | `src/models/v1-router-inputs-request.ts` |
| `ListRouterInputsResponse` | `listRouterInputsResponseSchema` | `src/models/list-router-inputs-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listRouterNetworkInterfaces

- **Signature**: `listRouterNetworkInterfaces(request?: Operations.ListRouterNetworkInterfacesRequest, options?: RequestOptions): ApiPromise<ListRouterNetworkInterfacesResponse, Operations.ListRouterNetworkInterfacesError>`
- **Wire**: `POST /v1/routerNetworkInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRouterNetworkInterfacesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.ListRouterNetworkInterfacesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRouterNetworkInterfacesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1RouterNetworkInterfacesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterNetworkInterfacesRequest` | `v1RouterNetworkInterfacesRequestSchema` | `src/models/v1-router-network-interfaces-request.ts` |
| `ListRouterNetworkInterfacesResponse` | `listRouterNetworkInterfacesResponseSchema` | `src/models/list-router-network-interfaces-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listRouterOutputs

- **Signature**: `listRouterOutputs(request?: Operations.ListRouterOutputsRequest, options?: RequestOptions): ApiPromise<ListRouterOutputsResponse, Operations.ListRouterOutputsError>`
- **Wire**: `POST /v1/routerOutputs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRouterOutputsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.ListRouterOutputsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRouterOutputsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1RouterOutputsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterOutputsRequest` | `v1RouterOutputsRequestSchema` | `src/models/v1-router-outputs-request.ts` |
| `ListRouterOutputsResponse` | `listRouterOutputsResponseSchema` | `src/models/list-router-outputs-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listSourceEndpoints

- **Signature**: `listSourceEndpoints(request?: Operations.ListSourceEndpointsRequest, options?: RequestOptions): ApiPromise<ListSourceEndpointsResponse, Operations.ListSourceEndpointsError>`
- **Wire**: `POST /v1/sourceEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSourceEndpointsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.ListSourceEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSourceEndpointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `V1SourceEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1SourceEndpointsRequest` | `v1SourceEndpointsRequestSchema` | `src/models/v1-source-endpoints-request.ts` |
| `ListSourceEndpointsResponse` | `listSourceEndpointsResponseSchema` | `src/models/list-source-endpoints-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### removeFlowVpcInterface2

- **Signature**: `removeFlowVpcInterface2(request: Operations.RemoveFlowVpcInterface2Request, options?: RequestOptions): ApiPromise<RemoveFlowVpcInterfaceResponse, Operations.RemoveFlowVpcInterface2Error>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/vpcInterfaces/{VpcInterfaceName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveFlowVpcInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.RemoveFlowVpcInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveFlowVpcInterface2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `vpcInterfaceName` | `path` | `VpcInterfaceName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveFlowVpcInterfaceResponse` | `removeFlowVpcInterfaceResponseSchema` | `src/models/remove-flow-vpc-interface-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateBridgeState2

- **Signature**: `updateBridgeState2(request: Operations.UpdateBridgeState2Request, options?: RequestOptions): ApiPromise<UpdateBridgeStateResponse, Operations.UpdateBridgeState2Error>`
- **Wire**: `PUT /v1/bridges/{BridgeArn}/state`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBridgeStateResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Operations.UpdateBridgeState2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateBridgeState2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bridgeArn` | `path` | `BridgeArn` | `string` | yes |
| `body` | `body` | — | `V1BridgesStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BridgesStateRequest` | `v1BridgesStateRequestSchema` | `src/models/v1-bridges-state-request.ts` |
| `UpdateBridgeStateResponse` | `updateBridgeStateResponseSchema` | `src/models/update-bridge-state-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

