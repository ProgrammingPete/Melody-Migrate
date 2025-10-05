// Test script for Amazon Music implementation
const { default: AmazonMusicAPI } = require('./src/app/amazon-music/index.ts');

// Mock environment variables for testing
process.env.NEXT_PUBLIC_AMAZON_MUSIC_API_URL = 'http://127.0.0.1:8000';
process.env.NEXT_PUBLIC_AMAZON_MUSIC_TOKEN = 'test_token_123';

async function testAmazonMusicAPI() {
    console.log('🎵 Testing Amazon Music API Implementation...\n');
    
    const api = new AmazonMusicAPI();
    
    try {
        // Test 1: Login
        console.log('1. Testing Login...');
        const loginResult = await api.LogIn();
        console.log(`   Login successful: ${loginResult}`);
        if (!loginResult) {
            throw new Error('Login failed - check token and server');
        }
        console.log();
        
        // Test 2: Get Playlists
        console.log('2. Testing Get Playlists...');
        const playlists = await api.GetPlaylists();
        console.log(`   Found ${playlists.length} playlists:`);
        playlists.forEach(p => console.log(`   - ${p.name} (${p.id})`));
        console.log();
        
        // Test 3: Get Songs from Library
        console.log('3. Testing Get Songs from Library...');
        const librarySongs = await api.GetSongsFromLibrary();
        console.log(`   Found ${librarySongs.length} songs in library:`);
        librarySongs.forEach(s => console.log(`   - ${s.title} by ${s.artist}`));
        console.log();
        
        // Test 4: Search for Song
        console.log('4. Testing Search for Song...');
        const searchResult = await api.SearchForSong('Shape of You', 'Ed Sheeran', '÷ (Divide)');
        console.log(`   Search result ID: ${searchResult}`);
        if (!searchResult) {
            console.warn('   Warning: No search results found');
        }
        console.log();
        
        // Test 5: Create Playlist
        console.log('5. Testing Create Playlist...');
        const newPlaylistId = await api.CreatePlaylist('Test Playlist', [searchResult], 'Created by test script');
        console.log(`   Created playlist with ID: ${newPlaylistId}\n`);
        
        console.log('✅ All tests completed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

testAmazonMusicAPI();