# Assignment 2 – Technical Explanations

## 1. Request Journey: GET /api/admin/users?page=2

When someone sends a request to `GET /api/admin/users?page=2`, it passes through different parts of our application before getting a response.

First, the request enters `app.js`. The request ID middleware checks whether the request already has an ID. If it does, the same ID is used. Otherwise, a new ID is created. This ID helps us identify and track the request.

Next, the request reaches the admin routes. The `authenticateToken` middleware checks whether the user has provided a valid JWT in the Authorization header. If the token is valid, the user's ID and role are stored in `req.user`.

After that, `authorize('admin')` checks whether the user's role is `admin`. If the user is not an admin, the request is rejected with a 403 Forbidden response.

If the user is an admin, the request reaches the `listUsers` controller. The controller reads the page number and other query parameters. It checks whether the values are valid and then calls the `getAllUsers` function in the service file.

The service gets the matching user details and the total number of users from MongoDB. It uses `Promise.all()` to run these database operations at the same time. Finally, the controller sends the results and pagination details back to the user.

## 2. Error Journey: TokenExpiredError

When a user tries to access a protected route, the `authenticateToken` middleware uses `jwt.verify()` to check the JWT.

If the token has expired, `jwt.verify()` throws a `TokenExpiredError`.

Since our project uses Express 5, the error is automatically passed to the error-handling middleware.

Our central error handler checks the type of error. If it is a `TokenExpiredError`, it sends a 401 Unauthorized response with the error code `TOKEN_EXPIRED`.

The response also includes the request ID, which helps us identify the request that caused the error.

## 3. Express Version and Asynchronous Error Handling

Our project uses Express version 5.3.0.

Express 5 can handle errors from asynchronous functions automatically. If an asynchronous route or middleware throws an error or returns a rejected promise, Express forwards that error to the error-handling middleware.

Because of this, we do not need to write a separate `asyncHandler` function for every asynchronous controller.

Our central error handler receives these errors and sends the appropriate response to the client.

## 4. Promise.all() vs Sequential Execution

In our account summary feature, we use two methods to execute database operations: parallel and sequential execution.

In parallel execution, `Promise.all()` runs multiple independent database queries at the same time. For example, getting the user's profile, counting successful logins, and getting recent login activity can happen together. This can save time.

In sequential execution, one database query runs only after the previous query is completed. This can take more time because the operations happen one after another.

If one of the promises passed to `Promise.all()` fails, the whole `Promise.all()` operation is rejected. However, the other operations that have already started are not automatically cancelled.

We should avoid using `Promise.all()` when one operation depends on the result of another, when operations must happen in a particular order, or when running them together could cause unwanted changes.

For independent database queries, parallel execution can improve performance.

## 5. Stale Role Experiment

In this experiment, a normal user logs in and receives a JWT containing their user ID and role.

After that, an administrator changes the user's role in the database.

However, the old JWT still contains the role that was given when the token was created. Changing the role in MongoDB does not automatically change the information inside an already-issued token.

This means the old token continues to contain the previous role until it expires or is invalidated.

This experiment shows that JWT information does not automatically update when database information changes. If an application needs role changes to take effect immediately, it must check the user's current role in the database or use another method to invalidate old tokens.