
// Imports the User model to retrieve user information from MongoDB.
const User = require('../models/userModel');

// Handles requests to view the authenticated user's profile.
const getProfile = async (req, res) => {
    try {

        // Retrieves the user ID attached to req.user by authentication middleware.
        const userId = req.user.id;

        // Searches MongoDB for the user with this ID.
        // select('name email') retrieves only the name and email fields.
        // This prevents the password hash from being retrieved for the response.
        const user = await User.findById(userId).select('name email');

        // Checks whether the user still exists in the database.
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Returns the authenticated user's profile information.
        return res.status(200).json({
            success: true,
            message: 'Profile fetched successfully',
            data: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        // Displays unexpected errors in the server terminal.
        console.error('Profile fetch error:', error.message);

        // Sends a general server error response.
        return res.status(500).json({
            success: false,
            message: 'Something went wrong while fetching the profile'
        });
    }
};

// Makes the profile controller available to the routes.
module.exports = {
    getProfile
};
