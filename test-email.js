const nodemailer = require('nodemailer');
require('dotenv').config({ path: './server/.env' }); // Load env from server folder

async function testEmail() {
    console.log('Testing Email Configuration...');
    console.log('User:', process.env.EMAIL_USER);
    // Don't log the full password for security, just length
    console.log('Password Length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 0);

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER, // Send to self
        subject: 'Test Email from MsFarm Debugger',
        text: 'If you receive this, Nodemailer is working correctly!'
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent successfully!');
        console.log('Response:', info.response);
    } catch (error) {
        console.error('Error sending email:', error);
        if (error.code === 'EAUTH') {
            console.error('\nPOSSIBLE CAUSE: Authentication failed.');
            console.error('If you are using Gmail, you MUST use an App Password, not your login password.');
            console.error('1. Enable 2-Step Verification on your Google Account.');
            console.error('2. Go to https://myaccount.google.com/apppasswords');
            console.error('3. Generate a new App Password.');
            console.error('4. Update your .env file with this 16-character code.');
        }
    }
}

testEmail();
