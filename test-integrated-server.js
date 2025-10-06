// Test the integrated server
const fetch = require('node-fetch');

const API_URL = 'https://amazon-music-api.vercel.app';
const TOKEN = 'YOUR_REAL_AMAZON_TOKEN_HERE'; // Get from https://amazon-music-api.vercel.app/login

async function testIntegratedAPI() {
    console.log('🎵 Testing Hosted Amazon Music API...\n');
    
    const headers = {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json'
    };
    
    try {
        // Test account endpoint
        console.log('1. Testing /account...');
        const response = await fetch(`${API_URL}/account`, { headers });
        console.log('Status:', response.status);
        
        if (response.ok) {
            const data = await response.json();
            console.log('✅ Success - Amazon Music API connection working');
        } else {
            console.log('❌ Failed:', await response.text());
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testIntegratedAPI();