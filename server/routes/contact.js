const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');
const nodemailer = require('nodemailer');

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // Use environment variables for production
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// POST /api/contact
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, service, message } = req.body;

        // Save to database
        const newInquiry = new Inquiry({ name, email, phone, service, message });
        await newInquiry.save();

        // Send email notification (optional: wrap in try-catch to not fail request if email fails)
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: process.env.Main_EMAIL || process.env.EMAIL_USER, // Send to business owner
                subject: `New Inquiry from ${name} - ${service}`,
                text: `
          Name: ${name}
          Email: ${email}
          Phone: ${phone}
          Service: ${service}
          Message: ${message}
        `
            };
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log('Error sending email:', error);
                } else {
                    console.log('Email sent:', info.response);
                }
            });
        }

        res.status(201).json({ message: 'Inquiry received successfully!' });
    } catch (error) {
        console.error('Error saving inquiry:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
