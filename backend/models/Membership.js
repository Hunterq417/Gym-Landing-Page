const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    planType: {
        type: String,
        required: [true, 'Plan type is required'],
        enum: ['basic', 'premium', 'vip']
    },
    planName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    duration: {
        type: Number, // in months
        required: true
    },
    features: [{
        type: String
    }],
    startDate: {
        type: Date,
        default: Date.now
    },
    endDate: {
        type: Date,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentId: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

// Calculate end date based on start date and duration
membershipSchema.pre('save', function(next) {
    if (this.isNew || this.isModified('startDate') || this.isModified('duration')) {
        const endDate = new Date(this.startDate);
        endDate.setMonth(endDate.getMonth() + this.duration);
        this.endDate = endDate;
    }
    next();
});

module.exports = mongoose.model('Membership', membershipSchema);