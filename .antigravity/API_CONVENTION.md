# API Convention - UTEShop Project

This document defines the Standard Operating Procedure (SOP) for API response structures to ensure synchronization between Backend and Frontend.

## 1. Protocol and Format
- **Format**: JSON is the mandatory default data exchange format.
- **Charset**: Always use **UTF-8** to ensure correct display of Vietnamese and special characters.
- **Naming Convention**: Use **camelCase** for all JSON keys (e.g., `userId`, `createdAt`, `productName`).

## 2. General Response Structure (The Envelope)
Every server response must be wrapped in a consistent "Envelope" object.

### Mandatory Fields:
- `success` (boolean): Quick status check for Frontend (true/false).
- `code` (number): Response identifier code (usually matches HTTP Status or internal application code).
- `message` (string): A brief, human-readable message about the result.
- `data` (object | array | null): The primary response payload.
    - If no data: return `null` for objects, `[]` for lists.
- `timestamp` (number): Response time in Unix Timestamp (seconds) or ISO 8601.

## 3. Metadata & Pagination
For APIs returning lists, pagination info must reside in the `meta` object, not inside `data`.

```json
"meta": {
  "pagination": {
    "total": 100,
    "count": 10,
    "perPage": 10,
    "currentPage": 1,
    "totalPages": 10
  },
  "apiVer": "v1.0",
  "serverNode": "node-01"
}
```

## 4. Error Handling
When errors occur (4xx or 5xx), the response must provide enough detail for Frontend developers while remaining secure.

- `errors` (object): Field-specific error details (primarily for validation).
- `requestId` (string): A unique ID for the specific request to trace in logs (Sentry/ELK).

> [!IMPORTANT]
> **Golden Rule**: Never return raw system errors (Stack traces) to the end user.

## 5. HTTP Status Codes
The project strictly follows standard HTTP status semantics:

| Code | Meaning | Usage |
|:---|:---|:---|
| **200** | OK | Success for GET, PUT, or PATCH. |
| **201** | Created | Success for POST (new resource created). |
| **400** | Bad Request | Invalid format or missing required fields. |
| **401** | Unauthorized | Not logged in or Token expired. |
| **403** | Forbidden | Logged in but insufficient permissions. |
| **404** | Not Found | Endpoint or resource does not exist. |
| **422** | Unprocessable Entity | Logic/Validation error (e.g., Email already exists). |
| **500** | Internal Server Error | Server-side code failure. |

## 6. Examples

### Success Case (Single Object)
```json
{
  "success": true,
  "code": 200,
  "message": "Product retrieved successfully",
  "data": {
    "id": "PROD-123",
    "name": "Macbook M3 2024",
    "price": 2500,
    "currency": "USD"
  },
  "timestamp": 1715065200
}
```

### Error Case (Validation)
```json
{
  "success": false,
  "code": 422,
  "message": "Validation failed",
  "data": null,
  "errors": {
    "email": "Invalid email format",
    "password": "Password must be at least 8 characters"
  },
  "requestId": "req-abc-123",
  "timestamp": 1715065200
}
```
