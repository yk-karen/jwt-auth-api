# API Testing Documentation

## Project: User Authentication API using JWT

**Testing Tool:** Postman

**Base URL:** `http://localhost:5000`

All three API endpoints were tested using Postman.

## 1. User Registration

**Endpoint:** `POST /api/auth/register`

**Test Case 1: Register a new user**

Request body:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "ExamplePassword123"
}
```

Expected result: `201 Created`

Actual result: User registered successfully. User ID, name and email were returned. Password was not exposed.

**Status: PASSED**

**Test Case 2: Register with an existing email**

Request: Register again using an already registered email address.

Expected result: `409 Conflict`

Actual result: Registration rejected with the message "Email already registered".

**Status: PASSED**

**Test Case 3: Register with invalid input**

Request: Register using an invalid email address.

Expected result: `400 Bad Request`

Actual result: Validation error returned with the message "Please provide a valid email address".

**Status: PASSED**

## 2. User Login

**Endpoint:** `POST /api/auth/login`

**Test Case 4: Login with correct credentials**

Request body:

```json
{
  "email": "registered-test-email@example.com",
  "password": "<correct-test-password>"
}
```

Expected result: `200 OK`

Actual result: Login successful. A JWT token and user details were returned.

**Status: PASSED**

**Test Case 5: Login with incorrect password**

Request: Use the registered email with an incorrect password.

Expected result: `401 Unauthorized`

Actual result: Login rejected with the message "Invalid email or password".

**Status: PASSED**

## 3. Protected User Profile

**Endpoint:** `GET /api/users/profile`

**Test Case 6: Access profile without a JWT**

Request: Send a GET request without an Authorization token.

Expected result: `401 Unauthorized`

Actual result: Request rejected with the message "Authentication token required".

**Status: PASSED**

**Test Case 7: Access profile with an invalid JWT**

Request: Send a GET request with an invalid Bearer token.

Expected result: `401 Unauthorized`

Actual result: Request rejected with the message "Invalid or expired token".

**Status: PASSED**

**Test Case 8: Access profile with an expired JWT**

Request: Send a GET request with a validly signed but expired JWT.

Expected result: `401 Unauthorized`

Actual result: Request rejected with the message "Invalid or expired token".

**Status: PASSED**

**Test Case 9: Access profile with a valid JWT**

Request: Send a GET request with the valid JWT obtained after successful login.

Authorization format:

```text
Authorization: Bearer <JWT_TOKEN>
```

Expected result: `200 OK`

Actual result: Profile fetched successfully. The response contained the authenticated user's ID, name and email. Password and password hash were not returned.

**Status: PASSED**

## 4. Testing Summary

| Test | Description | Result |
|---|---|---|
| 1 | Register new user | PASSED |
| 2 | Duplicate email registration | PASSED |
| 3 | Invalid registration input | PASSED |
| 4 | Login with correct credentials | PASSED |
| 5 | Login with incorrect password | PASSED |
| 6 | Profile without token | PASSED |
| 7 | Profile with invalid token | PASSED |
| 8 | Profile with expired token | PASSED |
| 9 | Profile with valid token | PASSED |

**Overall Result: 9 out of 9 test cases passed.**