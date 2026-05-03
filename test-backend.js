const axios = require('axios');

async function testBackend() {
    try {
        console.log('Testing Root Endpoint...');
        const rootResponse = await axios.get('http://localhost:5000/');
        console.log('Root Endpoint Status:', rootResponse.status);
        console.log('Root Endpoint Data:', rootResponse.data);

        console.log('\nTesting Contact API (Mock Submission)...');
        const contactResponse = await axios.post('http://localhost:5000/api/contact', {
            name: 'Test User',
            email: 'test@example.com',
            phone: '1234567890',
            service: 'General Inquiry',
            message: 'This is a test message from the debugger script.'
        });
        console.log('Contact API Status:', contactResponse.status);
        console.log('Contact API Data:', contactResponse.data);
        console.log('\nSUCCESS: Backend and MongoDB are working correctly!');

    } catch (error) {
        console.error('\nERROR: Backend check failed.');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else if (error.request) {
            console.error('No response received. Is the server running on port 5000?');
        } else {
            console.error('Error Message:', error.message);
        }
    }
}

testBackend();
