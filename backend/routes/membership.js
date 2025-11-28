const express = require('express');
const Membership = require('../models/Membership');
const User = require('../models/User');

const router = express.Router();

// Get membership plans (public)
router.get('/plans', (req, res) => {
    try {
        const plans = [
            {
                id: 'basic',
                name: 'Basic Plan',
                price: 29.99,
                duration: 1,
                features: [
                    'Access to gym equipment',
                    'Basic workout plans',
                    'Locker room access',
                    'Free parking'
                ]
            },
            {
                id: 'premium',
                name: 'Premium Plan',
                price: 59.99,
                duration: 1,
                features: [
                    'Everything in Basic',
                    'Group fitness classes',
                    'Personal trainer consultation',
                    'Sauna and steam room',
                    'Nutrition guidance'
                ]
            },
            {
                id: 'vip',
                name: 'VIP Plan',
                price: 99.99,
                duration: 1,
                features: [
                    'Everything in Premium',
                    'Unlimited personal training',
                    '24/7 gym access',
                    'Priority booking',
                    'Massage therapy',
                    'Premium supplements'
                ]
            }
        ];

        res.json({
            message: 'Membership plans retrieved successfully',
            plans
        });
    } catch (error) {
        console.error('Get plans error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Subscribe to membership plan
router.post('/subscribe', async (req, res) => {
    try {
        const { userId, planType, duration } = req.body;

        // Validate user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Get plan details
        const plans = {
            basic: { name: 'Basic Plan', price: 29.99, features: ['Access to gym equipment', 'Basic workout plans', 'Locker room access', 'Free parking'] },
            premium: { name: 'Premium Plan', price: 59.99, features: ['Everything in Basic', 'Group fitness classes', 'Personal trainer consultation', 'Sauna and steam room', 'Nutrition guidance'] },
            vip: { name: 'VIP Plan', price: 99.99, features: ['Everything in Premium', 'Unlimited personal training', '24/7 gym access', 'Priority booking', 'Massage therapy', 'Premium supplements'] }
        };

        const selectedPlan = plans[planType];
        if (!selectedPlan) {
            return res.status(400).json({ message: 'Invalid plan type' });
        }

        // Calculate price based on duration
        const totalPrice = selectedPlan.price * (duration || 1);

        // Create membership
        const membership = new Membership({
            user: userId,
            planType,
            planName: selectedPlan.name,
            price: totalPrice,
            duration: duration || 1,
            features: selectedPlan.features
        });

        await membership.save();

        // Update user's membership type
        user.membershipType = planType;
        await user.save();

        // Populate user details
        await membership.populate('user', 'name email phone');

        res.status(201).json({
            message: 'Membership subscription created successfully',
            membership
        });
    } catch (error) {
        console.error('Subscribe error:', error);
        res.status(400).json({ message: error.message });
    }
});

// Get user memberships
router.get('/user/:userId', async (req, res) => {
    try {
        const { userId } = req.params;

        const memberships = await Membership.find({ user: userId })
            .populate('user', 'name email phone')
            .sort({ createdAt: -1 });

        res.json({
            message: 'User memberships retrieved successfully',
            memberships
        });
    } catch (error) {
        console.error('Get user memberships error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all memberships (for admin)
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const memberships = await Membership.find()
            .populate('user', 'name email phone')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Membership.countDocuments();

        res.json({
            memberships,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalMemberships: total,
                hasNext: page < Math.ceil(total / limit),
                hasPrev: page > 1
            }
        });
    } catch (error) {
        console.error('Get memberships error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update membership status
router.put('/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { paymentStatus, isActive } = req.body;

        const membership = await Membership.findById(id);
        if (!membership) {
            return res.status(404).json({ message: 'Membership not found' });
        }

        if (paymentStatus) {
            membership.paymentStatus = paymentStatus;
        }

        if (typeof isActive === 'boolean') {
            membership.isActive = isActive;
        }

        await membership.save();
        await membership.populate('user', 'name email phone');

        res.json({
            message: 'Membership status updated successfully',
            membership
        });
    } catch (error) {
        console.error('Update membership status error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;