<!-- Generated file — do not edit; regenerated with the SDK. -->

# Entitlements — operations

Accessor: `client.entitlements` · Source: `src/resources/entitlements.ts` · 4 operations · Request and error types: namespace `Entitlements`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### grantFlowEntitlements

- **Signature**: `grantFlowEntitlements(request: Entitlements.GrantFlowEntitlementsRequest, options?: RequestOptions): ApiPromise<GrantFlowEntitlementsResponse, Entitlements.GrantFlowEntitlementsError>`
- **Wire**: `POST /v1/flows/{FlowArn}/entitlements`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GrantFlowEntitlementsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Entitlements.GrantFlowEntitlementsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"grantFlowEntitlements420Exception"` [420] `GrantFlowEntitlements420Exception` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Entitlements.GrantFlowEntitlementsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsEntitlementsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsEntitlementsRequest` | `v1FlowsEntitlementsRequestSchema` | `src/models/v1-flows-entitlements-request.ts` |
| `GrantFlowEntitlementsResponse` | `grantFlowEntitlementsResponseSchema` | `src/models/grant-flow-entitlements-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `GrantFlowEntitlements420Exception` | `grantFlowEntitlements420ExceptionSchema` | `src/models/grant-flow-entitlements420-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listEntitlements

- **Signature**: `listEntitlements(request?: Entitlements.ListEntitlementsRequest, options?: RequestOptions): ApiPromise<ListEntitlementsResponse, Entitlements.ListEntitlementsError>`
- **Wire**: `GET /v1/entitlements`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEntitlementsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Entitlements.ListEntitlementsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Entitlements.ListEntitlementsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEntitlementsResponse` | `listEntitlementsResponseSchema` | `src/models/list-entitlements-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### revokeFlowEntitlement

- **Signature**: `revokeFlowEntitlement(request: Entitlements.RevokeFlowEntitlementRequest, options?: RequestOptions): ApiPromise<RevokeFlowEntitlementResponse, Entitlements.RevokeFlowEntitlementError>`
- **Wire**: `DELETE /v1/flows/{FlowArn}/entitlements/{EntitlementArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RevokeFlowEntitlementResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Entitlements.RevokeFlowEntitlementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Entitlements.RevokeFlowEntitlementRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `entitlementArn` | `path` | `EntitlementArn` | `string` | yes |
| `flowArn` | `path` | `FlowArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RevokeFlowEntitlementResponse` | `revokeFlowEntitlementResponseSchema` | `src/models/revoke-flow-entitlement-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### updateFlowEntitlement

- **Signature**: `updateFlowEntitlement(request: Entitlements.UpdateFlowEntitlementRequest, options?: RequestOptions): ApiPromise<UpdateFlowEntitlementResponse, Entitlements.UpdateFlowEntitlementError>`
- **Wire**: `PUT /v1/flows/{FlowArn}/entitlements/{EntitlementArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFlowEntitlementResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Entitlements.UpdateFlowEntitlementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"forbiddenException"` [403] `ForbiddenException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Entitlements.UpdateFlowEntitlementRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `entitlementArn` | `path` | `EntitlementArn` | `string` | yes |
| `flowArn` | `path` | `FlowArn` | `string` | yes |
| `body` | `body` | — | `V1FlowsEntitlementsRequestUpdateFlowEntitlement` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1FlowsEntitlementsRequestUpdateFlowEntitlement` | `v1FlowsEntitlementsRequestUpdateFlowEntitlementSchema` | `src/models/v1-flows-entitlements-request-update-flow-entitlement.ts` |
| `UpdateFlowEntitlementResponse` | `updateFlowEntitlementResponseSchema` | `src/models/update-flow-entitlement-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ForbiddenException` | `forbiddenExceptionSchema` | `src/models/forbidden-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

