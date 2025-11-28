const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [50, 'Name cannot exceed 50 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phone: {
        type: String,
        trim: true
    },
    message: {
        type: String,
        required: [true, 'Message is required'],
        trim: true,
        maxlength: [1000, 'Message cannot exceed 1000 characters']
    },
    subject: {
        type: String,
        enum: ['general', 'membership', 'training', 'other'],
        default: 'general'
    },
    isRead: {
        type: Boolean,
        default: false
    },
    response: {
        type: String,
        trim: true
    },
    respondedAt: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Contact', contactSchema);