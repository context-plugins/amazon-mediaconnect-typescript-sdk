<!-- Generated file — do not edit; regenerated with the SDK. -->

# Gateways — operations

Accessor: `client.gateways` · Source: `src/resources/gateways.ts` · 4 operations · Request and error types: namespace `Gateways`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGateway

- **Signature**: `createGateway(request?: Gateways.CreateGatewayRequest, options?: RequestOptions): ApiPromise<CreateGatewayResponse, Gateways.CreateGatewayError>`
- **Wire**: `POST /v1/gateways`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGatewayResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Gateways.CreateGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"createGateway420Exception"` [420] `CreateGateway420Exception` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.CreateGatewayRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1GatewaysRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1GatewaysRequest` | `v1GatewaysRequestSchema` | `src/models/v1-gateways-request.ts` |
| `CreateGatewayResponse` | `createGatewayResponseSchema` | `src/models/create-gateway-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `CreateGateway420Exception` | `createGateway420ExceptionSchema` | `src/models/create-gateway420-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteGateway

- **Signature**: `deleteGateway(request: Gateways.DeleteGatewayRequest, options?: RequestOptions): ApiPromise<DeleteGatewayResponse, Gateways.DeleteGatewayError>`
- **Wire**: `DELETE /v1/gateways/{GatewayArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteGatewayResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Gateways.DeleteGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.DeleteGatewayRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `gatewayArn` | `path` | `GatewayArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteGatewayResponse` | `deleteGatewayResponseSchema` | `src/models/delete-gateway-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeGateway

- **Signature**: `describeGateway(request: Gateways.DescribeGatewayRequest, options?: RequestOptions): ApiPromise<DescribeGatewayResponse, Gateways.DescribeGatewayError>`
- **Wire**: `GET /v1/gateways/{GatewayArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeGatewayResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Gateways.DescribeGatewayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.DescribeGatewayRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `gatewayArn` | `path` | `GatewayArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeGatewayResponse` | `describeGatewayResponseSchema` | `src/models/describe-gateway-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listGateways

- **Signature**: `listGateways(request?: Gateways.ListGatewaysRequest, options?: RequestOptions): ApiPromise<ListGatewaysResponse, Gateways.ListGatewaysError>`
- **Wire**: `GET /v1/gateways`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListGatewaysResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Gateways.ListGatewaysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Gateways.ListGatewaysRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListGatewaysResponse` | `listGatewaysResponseSchema` | `src/models/list-gateways-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

