<!-- Generated file — do not edit; regenerated with the SDK. -->

# GatewayInstances — operations

Accessor: `client.gatewayInstances` · Source: `src/resources/gateway-instances.ts` · 4 operations · Request and error types: namespace `GatewayInstances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterGatewayInstance

- **Signature**: `deregisterGatewayInstance(request: GatewayInstances.DeregisterGatewayInstanceRequest, options?: RequestOptions): ApiPromise<DeregisterGatewayInstanceResponse, GatewayInstances.DeregisterGatewayInstanceError>`
- **Wire**: `DELETE /v1/gateway-instances/{GatewayInstanceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeregisterGatewayInstanceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `GatewayInstances.DeregisterGatewayInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayInstances.DeregisterGatewayInstanceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `gatewayInstanceArn` | `path` | `GatewayInstanceArn` | `string` | yes |
| `force` | `query` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeregisterGatewayInstanceResponse` | `deregisterGatewayInstanceResponseSchema` | `src/models/deregister-gateway-instance-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeGatewayInstance

- **Signature**: `describeGatewayInstance(request: GatewayInstances.DescribeGatewayInstanceRequest, options?: RequestOptions): ApiPromise<DescribeGatewayInstanceResponse, GatewayInstances.DescribeGatewayInstanceError>`
- **Wire**: `GET /v1/gateway-instances/{GatewayInstanceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeGatewayInstanceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `GatewayInstances.DescribeGatewayInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayInstances.DescribeGatewayInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `gatewayInstanceArn` | `path` | `GatewayInstanceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeGatewayInstanceResponse` | `describeGatewayInstanceResponseSchema` | `src/models/describe-gateway-instance-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listGatewayInstances

- **Signature**: `listGatewayInstances(request?: GatewayInstances.ListGatewayInstancesRequest, options?: RequestOptions): ApiPromise<ListGatewayInstancesResponse, GatewayInstances.ListGatewayInstancesError>`
- **Wire**: `GET /v1/gateway-instances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGatewayInstancesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `GatewayInstances.ListGatewayInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayInstances.ListGatewayInstancesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filterArn` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGatewayInstancesResponse` | `listGatewayInstancesResponseSchema` | `src/models/list-gateway-instances-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateGatewayInstance

- **Signature**: `updateGatewayInstance(request: GatewayInstances.UpdateGatewayInstanceRequest, options?: RequestOptions): ApiPromise<UpdateGatewayInstanceResponse, GatewayInstances.UpdateGatewayInstanceError>`
- **Wire**: `PUT /v1/gateway-instances/{GatewayInstanceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateGatewayInstanceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `GatewayInstances.UpdateGatewayInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GatewayInstances.UpdateGatewayInstanceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `gatewayInstanceArn` | `path` | `GatewayInstanceArn` | `string` | yes |
| `body` | `body` | — | `V1GatewayInstancesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1GatewayInstancesRequest` | `v1GatewayInstancesRequestSchema` | `src/models/v1-gateway-instances-request.ts` |
| `UpdateGatewayInstanceResponse` | `updateGatewayInstanceResponseSchema` | `src/models/update-gateway-instance-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

