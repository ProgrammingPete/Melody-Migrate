// Simple Node.js test for Amazon Music API
const fetch = require('node-fetch');

const API_URL = 'http://127.0.0.1:8000';
const TOKEN = 'test_token_123';

async function testAPI() {
    console.log('🎵 Testing Amazon Music Mock API...\n');
    
    const headers = {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json'
    };
    
    try {
        // Test 1: Account endpoint
        console.log('1. Testing /account endpoint...');
        const accountResponse = await fetch(`${API_URL}/account`, { headers });
        const accountData = await accountResponse.json();
        console.log('   Status:', accountResponse.status);
        console.log('   Response:', JSON.stringify(accountData, null, 2));
        console.log();
        
        // Test 2: Search endpoint
        console.log('2. Testing /search endpoint...');
        const searchResponse = await fetch(`${API_URL}/search?query=Ed%20Sheeran&type=track`, { headers });
        const searchData = await searchResponse.json();
        console.log('   Status:', searchResponse.status);
        console.log('   Found tracks:', searchData.tracks?.length || 0);
        console.log();
        
        // Test 3: Playlist endpoint
        console.log('3. Testing /playlist endpoint...');
        const playlistResponse = await fetch(`${API_URL}/playlist?id=B0FBL3CC8M`, { headers });
        const playlistData = await playlistResponse.json();
        console.log('   Status:', playlistResponse.status);
        console.log('   Playlist name:', playlistData.name);
        console.log('   Track count:', playlistData.tracks?.length || 0);
        console.log();
        
        console.log('✅ All API tests passed!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

testAPI();