# User Authentication API using JWT

A beginner-level backend authentication system built using Node.js, Express.js, MongoDB, and JSON Web Tokens (JWT).

## 1. Project Overview

This project implements a basic user authentication system that allows users to:

- Register a new account.
- Log in using their email and password.
- Access protected API routes using JWT authentication.
- Retrieve their own profile information after successful authentication.

Passwords are hashed using bcrypt before being stored in MongoDB. JWT is used to authenticate users accessing protected routes.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- dotenv
- Postman

## 3. Project Structure

```text
jwt-auth-api/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   └── userModel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── services/
│   │   └── authService.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 4. Installation and Setup

### Prerequisites

- Node.js and npm installed.
- MongoDB Atlas account or a MongoDB connection string.
- Postman for API testing.

### Step 1: Clone the Repository

```bash
git clone <your-github-repository-url>
```

Navigate into the project folder:

```bash
cd jwt-auth-api
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory.

Add the following environment variables:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_long_random_secret
```

Replace the placeholders with your actual MongoDB connection string and a securely generated JWT secret.

**Important:** Never commit the `.env` file or expose actual credentials.

### Step 4: Start the Server

```bash
npm start
```

The server will run on:

```text
http://localhost:5000
```

## 5. API Endpoint Documentation

### A. User Registration

**Endpoint:** `POST /api/auth/register`

**Access:** Public

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password@123"
}
```

**Successful Response (201 Created):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

Passwords are hashed before being stored in the database. The password hash is never returned in the response.

### B. User Login

**Endpoint:** `POST /api/auth/login`

**Access:** Public

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "Password@123"
}
```

**Successful Response (200 OK):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<JWT_TOKEN>",
    "user": {
      "id": "USER_ID",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

A JWT token is generated after successful authentication. The token expires after one hour.

### C. Get User Profile

**Endpoint:** `GET /api/users/profile`

**Access:** Authenticated users only

**Authorization Header:**

```text
Authorization: Bearer <JWT_TOKEN>
```

**Successful Response (200 OK):**

```json
{
  "success": true,
  "message": "Profile fetched successfully",
  "data": {
    "id": "USER_ID",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

A valid JWT must be provided to access this endpoint.

## 6. Error Handling

The API handles the following error scenarios:

| Scenario | HTTP Status |
|---|---:|
| Missing required registration fields | 400 |
| Invalid email address | 400 |
| Weak password | 400 |
| Existing email registration | 409 |
| Missing login fields | 400 |
| Invalid login credentials | 401 |
| Missing authentication token | 401 |
| Invalid JWT | 401 |
| Expired JWT | 401 |
| User not found | 404 |
| Unexpected server error | 500 |

Generic login error messages are used to avoid revealing whether an email address is registered.

## 7. API Testing

All API endpoints were tested using Postman.

The following test scenarios were demonstrated:

| No. | Test Case | Expected Result |
|---:|---|---|
| 1 | Register a new user | Success |
| 2 | Register with an existing email | Rejected |
| 3 | Register with invalid input | Validation error |
| 4 | Login with correct credentials | JWT returned |
| 5 | Login with incorrect credentials | Rejected |
| 6 | Access profile without JWT | 401 Unauthorized |
| 7 | Access profile with invalid JWT | 401 Unauthorized |
| 8 | Access profile with expired JWT | 401 Unauthorized |
| 9 | Access profile with valid JWT | Profile returned successfully |

Detailed test cases and results are documented in [API_TESTING.md](API_TESTING.md).

## 8. Security Features

- Passwords are hashed using bcrypt.
- JWT secrets are stored in environment variables.
- JWT tokens have an expiration time of one hour.
- User inputs are validated.
- Passwords and password hashes are never exposed in API responses.
- Protected routes require valid JWT authentication.
- Duplicate email registrations are handled.
- Appropriate HTTP status codes and error responses are returned.

## 9. Running the Application

To start the application:

```bash
npm start
```

The application connects to MongoDB and starts the Express server on port 5000.