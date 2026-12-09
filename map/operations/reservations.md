<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reservations — operations

Accessor: `client.reservations` · Source: `src/resources/reservations.ts` · 2 operations · Request and error types: namespace `Reservations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-mediaconnect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeReservation

- **Signature**: `describeReservation(request: Reservations.DescribeReservationRequest, options?: RequestOptions): ApiPromise<DescribeReservationResponse, Reservations.DescribeReservationError>`
- **Wire**: `GET /v1/reservations/{ReservationArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeReservationResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Reservations.DescribeReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"notFoundException"` [404] `NotFoundException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reservations.DescribeReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `reservationArn` | `path` | `ReservationArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReservationResponse` | `describeReservationResponseSchema` | `src/models/describe-reservation-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listReservations

- **Signature**: `listReservations(request?: Reservations.ListReservationsRequest, options?: RequestOptions): ApiPromise<ListReservationsResponse, Reservations.ListReservationsError>`
- **Wire**: `GET /v1/reservations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListReservationsResponse`
- **Error**: `AmazonMediaconnectError` with `kind: "api"`, an instance of `Reservations.ListReservationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"serviceUnavailableException"` [503] `ServiceUnavailableException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reservations.ListReservationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListReservationsResponse` | `listReservationsResponseSchema` | `src/models/list-reservations-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ServiceUnavailableException` | `serviceUnavailableExceptionSchema` | `src/models/service-unavailable-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

