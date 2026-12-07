
// Loads the environment variables written in our .env file.
// We do this first because other files may need these variables.
require('dotenv').config();

// Imports the Express application created in app.js.
// This application contains our routes and middleware.
const app = require('./app');

// Imports the connectDB function from config/database.js.
// We will use this function to connect our application to MongoDB.
const connectDB = require('./config/database');

// Gets the port number from the .env file.
// If no port is specified, the application uses port 5000.
const PORT = process.env.PORT || 5000;

// Creates an asynchronous function to start our application.
// We use async because connecting to MongoDB takes time.
const startServer = async () => {
    try {
        // Connects our application to MongoDB.
        // await makes JavaScript wait until the connection attempt finishes.
        await connectDB();

        // Starts the Express server only after MongoDB connects successfully.
        // app.listen() makes our application ready to receive HTTP requests.
        app.listen(PORT, () => {
            // Displays a message in the terminal when the server starts.
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        // Runs if the MongoDB connection or server startup process fails.
        // Displays the error message in the terminal.
        console.error('Failed to start server:', error.message);

        // Stops the application because it cannot work properly
        // without a successful database connection.
        process.exit(1);
    }
};

// Calls the function above to start the application.
startServer();
