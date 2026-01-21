import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true,
        trim: true 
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
        required: true // Added required
    },
    role: { 
        type: String, 
        enum: ['admin', 'employee'], 
        required: true,
        default: 'employee' // Added default
    },
    profileImage: { 
        type: String,
        default: '' // Added default
    }
}, {
    timestamps: true // This automatically adds createdAt and updatedAt
});

// Use singular 'User' - Mongoose will create collection 'users'
const User = mongoose.model('User', userSchema);

export default User;