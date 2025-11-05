import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {    
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
        trim: true,
    },
    firebaseUid: { 
        type: String, 
        unique: true, 
        sparse: true 
    },
    favorites: {
        type: [Number], 
        default: [],    
    },
    picture: {
        type: String,
    },
}, { timestamps: true });

export default mongoose.model('users', userSchema);