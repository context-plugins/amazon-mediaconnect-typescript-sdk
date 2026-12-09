<!-- Generated file — do not edit; regenerated with the SDK. -->

# RouternetworkinterfaceApi — operations

Accessor: `client.routernetworkinterfaceApi` · Source: `src/resources/routernetworkinterface-api.ts` · 6 operations · Request and error types: namespace `RouternetworkinterfaceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetRouterNetworkInterface2

- **Signature**: `batchGetRouterNetworkInterface2(request: RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Request, options?: RequestOptions): ApiPromise<BatchGetRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error>`
- **Wire**: `GET /v1/routerNetworkInterfaces`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BatchGetRouterNetworkInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouternetworkinterfaceApi.BatchGetRouterNetworkInterface2Request` (1):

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

### createRouterNetworkInterface

- **Signature**: `createRouterNetworkInterface(request?: RouternetworkinterfaceApi.CreateRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise<CreateRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError>`
- **Wire**: `POST /v1/routerNetworkInterface`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRouterNetworkInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouternetworkinterfaceApi.CreateRouterNetworkInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"routerNetworkInterfaceServiceQuotaExceededException"` [420] `RouterNetworkInterfaceServiceQuotaExceededException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouternetworkinterfaceApi.CreateRouterNetworkInterfaceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1RouterNetworkInterfaceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterNetworkInterfaceRequest` | `v1RouterNetworkInterfaceRequestSchema` | `src/models/v1-router-network-interface-request.ts` |
| `CreateRouterNetworkInterfaceResponse` | `createRouterNetworkInterfaceResponseSchema` | `src/models/create-router-network-interface-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `RouterNetworkInterfaceServiceQuotaExceededException` | `routerNetworkInterfaceServiceQuotaExceededExceptionSchema` | `src/models/router-network-interface-service-quota-exceeded-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### deleteRouterNetworkInterface

- **Signature**: `deleteRouterNetworkInterface(request: RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise<DeleteRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError>`
- **Wire**: `DELETE /v1/routerNetworkInterface/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteRouterNetworkInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouternetworkinterfaceApi.DeleteRouterNetworkInterfaceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRouterNetworkInterfaceResponse` | `deleteRouterNetworkInterfaceResponseSchema` | `src/models/delete-router-network-interface-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getRouterNetworkInterface

- **Signature**: `getRouterNetworkInterface(request: RouternetworkinterfaceApi.GetRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise<GetRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.GetRouterNetworkInterfaceError>`
- **Wire**: `GET /v1/routerNetworkInterface/{Arn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRouterNetworkInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouternetworkinterfaceApi.GetRouterNetworkInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouternetworkinterfaceApi.GetRouterNetworkInterfaceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRouterNetworkInterfaceResponse` | `getRouterNetworkInterfaceResponseSchema` | `src/models/get-router-network-interface-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listRouterNetworkInterfaces2

- **Signature**: `listRouterNetworkInterfaces2(request?: RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Request, options?: RequestOptions): ApiPromise<ListRouterNetworkInterfacesResponse, RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error>`
- **Wire**: `POST /v1/routerNetworkInterfaces`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListRouterNetworkInterfacesResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouternetworkinterfaceApi.ListRouterNetworkInterfaces2Request` (3):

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

### updateRouterNetworkInterface

- **Signature**: `updateRouterNetworkInterface(request: RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceRequest, options?: RequestOptions): ApiPromise<UpdateRouterNetworkInterfaceResponse, RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError>`
- **Wire**: `PUT /v1/routerNetworkInterface/{Arn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRouterNetworkInterfaceResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RouternetworkinterfaceApi.UpdateRouterNetworkInterfaceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `arn` | `path` | `Arn` | `string` | yes |
| `body` | `body` | — | `V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1RouterNetworkInterfaceRequestUpdateRouterNetworkInterface` | `v1RouterNetworkInterfaceRequestUpdateRouterNetworkInterfaceSchema` | `src/models/v1-router-network-interface-request-update-router-network-interface.ts` |
| `UpdateRouterNetworkInterfaceResponse` | `updateRouterNetworkInterfaceResponseSchema` | `src/models/update-router-network-interface-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

