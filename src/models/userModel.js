const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
    type: String,
    required: true
},
email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
},
password: {
    type: String,
    required: true,
    minlength: 8
},
role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
},

lastLoginAt: {
    type: Date,
    default: null
}
});
// Creates a model using the user schema.
const User = mongoose.model('User', userSchema);

// Makes the User model available to other files.
module.exports = User;
