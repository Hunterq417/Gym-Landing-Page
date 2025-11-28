const express = require('express');
const Contact = require('../models/Contact');

const router = express.Router();

// Submit contact form
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, message, subject } = req.body;

        const contact = new Contact({
            name,
            email,
            phone,
            message,
            subject: subject || 'general'
        });

        await contact.save();

        res.status(201).json({
            message: 'Contact form submitted successfully',
            contact: {
                id: contact._id,
                name: contact.name,
                email: contact.email,
                subject: contact.subject,
                createdAt: contact.createdAt
            }
        });
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(400).json({ message: error.message });
    }
});

// Get all contact submissions (for admin)
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const contacts = await Contact.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Contact.countDocuments();

        res.json({
            contacts,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalContacts: total,
                hasNext: page < Math.ceil(total / limit),
                hasPrev: page > 1
            }
        });
    } catch (error) {
        console.error('Get contacts error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single contact by ID
router.get('/:id', async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        // Mark as read when viewed
        if (!contact.isRead) {
            contact.isRead = true;
            await contact.save();
        }

        res.json(contact);
    } catch (error) {
        console.error('Get contact error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update contact (for admin responses)
router.put('/:id', async (req, res) => {
    try {
        const { response, isRead } = req.body;
        
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        if (response) {
            contact.response = response;
            contact.respondedAt = new Date();
        }

        if (typeof isRead === 'boolean') {
            contact.isRead = isRead;
        }

        await contact.save();

        res.json({
            message: 'Contact updated successfully',
            contact
        });
    } catch (error) {
        console.error('Update contact error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete contact
router.delete('/:id', async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        res.json({ message: 'Contact deleted successfully' });
    } catch (error) {
        console.error('Delete contact error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;