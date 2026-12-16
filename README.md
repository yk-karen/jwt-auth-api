# User Authentication API

A RESTful authentication and authorization API built with **Node.js, Express 5, MongoDB, and JSON Web Tokens (JWT)**.

This project demonstrates secure user authentication, role-based access control, request validation, centralized error handling, login activity tracking, and administrative user management.

It was developed as part of a backend development assignment, extending a basic JWT authentication system into a structured API with additional security and request-handling capabilities.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Token expiration and verification.
- Protected API endpoints.

### Authorization
- Role-based access control with `user` and `admin` roles.
- Middleware-based authorization.
- Admin-only endpoints.
- Prevention of users changing their own roles.

### Request Handling
- Request ID generation and tracking.
- Request validation using express-validator.
- Centralized error handling.
- Consistent API error responses.
- Handling of invalid, expired, and tampered JWTs.

### User Management
- User profile retrieval.
- Individual user lookup with access restrictions.
- Account activity summary.
- Successful login count and recent login activity.

### Administrative Operations
- List registered users.
- Pagination and filtering.
- Search users by name or email.
- Update user roles.
- Seed an administrator account.

### Database Operations
- MongoDB integration using Mongoose.
- Login activity recording.
- Parallel and sequential database query execution using `Promise.all()`.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | Backend framework |
| MongoDB Atlas | Database |
| Mongoose | Database object modelling |
| bcrypt | Password hashing |
| jsonwebtoken | JWT generation and verification |
| express-validator | Request validation |
| dotenv | Environment variable management |
| Postman | API testing |

---

## Project Architecture

The application follows a modular structure that separates routes, controllers, services, middleware, models, and configuration.

```text
jwt-auth-api/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── adminController.js
│   │
│   ├── errors/
│   │   ├── AppError.js
│   │   ├── ValidationError.js
│   │   ├── UnauthorizedError.js
│   │   ├── ForbiddenError.js
│   │   ├── NotFoundError.js
│   │   └── ConflictError.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── authorize.js
│   │   ├── requestId.js
│   │   ├── validate.js
│   │   ├── notFound.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── userModel.js
│   │   └── loginActivityModel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   └── userService.js
│   │
│   ├── validators/
│   │   ├── authValidators.js
│   │   ├── userValidators.js
│   │   └── adminValidators.js
│   │
│   ├── app.js
│   └── server.js
│
├── scripts/
│   ├── seedAdmin.js
│   └── decodeJwt.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── EXPLANATIONS.md
```

## How the Application Works

### Authentication Flow

1. A user submits registration details.
2. The password is hashed using bcrypt.
3. The user account is stored in MongoDB.
4. During login, the submitted password is compared with the stored hash.
5. After successful authentication, a JWT is generated.
6. The client sends the token in the Authorization header when accessing protected endpoints.
7. Authentication middleware verifies the token and attaches the decoded user information to the request.

### Authorization Flow

Authentication establishes the identity of the user. Authorization determines whether that user has permission to access a particular resource.

The application uses two roles:

- `user`: Access to permitted user-level resources.
- `admin`: Access to administrative operations.

Role-based authorization is implemented through middleware.

### Error Handling

Errors are handled centrally through a custom error-handling middleware.

The application handles validation errors, authentication failures, authorization failures, missing resources, duplicate records, invalid data formats, expired tokens, and unexpected server errors.

Each request is assigned a request ID, which is included in error responses to help identify and trace requests.

---

## Installation and Setup

### Prerequisites

- Node.js and npm.
- MongoDB Atlas account or a MongoDB connection string.
- Postman.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd jwt-auth-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1h
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
NODE_ENV=development
```

Replace the placeholder values with your own configuration.

**Security:** Never commit your `.env` file or expose your database credentials, administrator password, or JWT secret.

### 4. Seed the Administrator Account

```bash
npm run seed:admin
```

This script creates the administrator account using the configured administrator credentials.

### 5. Start the Server

```bash
npm start
```

The API runs at:

```text
http://localhost:5000
```

---

## API Documentation

All endpoints are prefixed with `/api`.

### Authentication Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a new user |
| POST | `/auth/login` | Public | Authenticate a user |

### User Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/users/profile` | Authenticated | Retrieve the current user's profile |
| GET | `/users/me/summary` | Authenticated | Retrieve account activity summary |
| GET | `/users/:id` | Authenticated / owner or admin | Retrieve a user's details |

### Administrative Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/admin/users` | Admin | List users with pagination and filters |
| PATCH | `/admin/users/:id/role` | Admin | Update a user's role |

### Authentication Header

Protected endpoints require a valid JWT:

```http
Authorization: Bearer <JWT_TOKEN>
```

### Example: User Registration

**Request**

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password@123"
}
```

**Expected response: `201 Created`**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Example: User Login

**Request**

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "john@example.com",
  "password": "Password@123"
}
```

**Expected response: `200 OK`**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<JWT_TOKEN>",
    "expiresIn": 3600,
    "user": {
      "id": "USER_ID",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### Example: Retrieve User Profile

**Request**

```http
GET /api/users/profile
Authorization: Bearer <JWT_TOKEN>
```

**Expected response: `200 OK`**

```json
{
  "success": true,
  "message": "Profile fetched successfully",
  "data": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "lastLoginAt": "2026-12-16T14:00:00.000Z"
  }
}
```

### Example: List Users (Admin)

**Request**

```http
GET /api/admin/users?page=1&limit=10&role=user&search=john
Authorization: Bearer <ADMIN_JWT_TOKEN>
```

This endpoint supports:

- Page number.
- Page size (between 1 and 50).
- Role filtering.
- Name and email search.

### Example: Update User Role (Admin)

**Request**

```http
PATCH /api/admin/users/USER_ID/role
Authorization: Bearer <ADMIN_JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "role": "admin"
}
```

The endpoint updates the selected user's role if the administrator is authorized to perform the operation. Administrators cannot change their own role.

---

## Account Activity and Database Operations

The account summary endpoint retrieves information about the user's profile and login activity.

```http
GET /api/users/me/summary?mode=parallel
Authorization: Bearer <JWT_TOKEN>
```

Two execution modes are supported:

- **Parallel:** Independent database operations are executed using `Promise.all()`.
- **Sequential:** Database operations are executed one after another.

The response includes profile information, successful login count, recent login activity, and the execution mode.

---

## Error Responses

The API uses appropriate HTTP status codes and structured error responses.

| Scenario | HTTP Status |
|---|---:|
| Invalid request data | 400 |
| Invalid or missing authentication token | 401 |
| Expired JWT | 401 |
| Invalid login credentials | 401 |
| Insufficient permissions | 403 |
| Resource not found | 404 |
| Duplicate resource | 409 |
| Unexpected server error | 500 |

Error responses include a message, error code, and request ID. Validation errors may also include field-level details.

---

## JWT Inspection and Tampering Experiment

The project includes a utility script at `scripts/decodeJwt.js` for inspecting JWT contents.

Run it using:

```bash
node scripts/decodeJwt.js <token>
```

The script:

- Splits the JWT into its three components.
- Decodes the header and payload using Base64URL decoding.
- Displays the decoded JSON.
- Converts the `iat` and `exp` timestamps into readable dates.
- Reports whether the token has expired.

The script does not use a JWT library to decode the token and does not verify its signature.

### Tampering Experiment

The experiment demonstrates why JWT signature verification is essential.

1. Register and log in using a normal user account.
2. Copy the generated JWT.
3. Decode the token using `decodeJwt.js`.
4. Modify the payload role from `user` to `admin`.
5. Re-encode the modified payload using Base64URL encoding.
6. Combine the modified header and payload with the original signature.
7. Send the modified token to the admin users endpoint.

**Expected result:** The request is rejected because the modified payload no longer matches the original signature.

Decoding a JWT does not provide permission to modify its claims. The server must verify the signature before trusting the token contents.

---

## Testing

API endpoints are tested using Postman.

The test scenarios cover:

- User registration and duplicate registration.
- Input validation.
- Successful and unsuccessful login.
- Missing, invalid, and expired JWTs.
- Access to protected routes.
- Role-based authorization.
- User profile retrieval.
- Account activity summaries.
- Pagination and filtering.
- Invalid pagination parameters.
- Administrator role changes.
- Prevention of self-role modification.
- Request ID tracking.
- Unknown route handling.
- JWT tampering.

The Postman collection and environment are provided with the project for reproducing the API tests.

---

## Environment and Security

The project follows several basic security practices:

- Passwords are stored as bcrypt hashes.
- JWT secrets are maintained through environment variables.
- Tokens have a configured expiration time.
- Protected routes require token verification.
- Authorization is checked separately from authentication.
- Request input is validated before processing.
- Sensitive password information is excluded from user responses.
- Generic login errors avoid disclosing whether an email address exists.
- Centralized error handling avoids exposing internal server details.

---

## Project Documentation

Additional documentation is provided in:

- `EXPLANATIONS.md` – Technical explanations of request processing, middleware, error handling, asynchronous operations, and JWT role changes.
- Postman collection and environment – API requests and test configuration.

---

## Author

Developed as a backend development assignment using Node.js, Express, MongoDB, and JWT authentication.
