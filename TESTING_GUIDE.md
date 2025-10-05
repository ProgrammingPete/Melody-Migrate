# Testing Amazon Music Implementation Locally

This guide explains how to test your Amazon Music implementation with a local FastAPI server.

## Prerequisites

- Python 3.8+ installed
- Node.js installed
- Both projects cloned locally

## Step-by-Step Testing Guide

### 1. Install FastAPI Dependencies

```bash
cd c:\Users\peter\git_projects\amazon-music
pip install fastapi uvicorn
```

**Note:** The amazon-music project is a CLI tool, not a server. We're creating a mock server for testing.

### 2. Start the Mock Amazon Music API Server

```bash
cd c:\Users\peter\git_projects\amazon-music
python test_server.py
```

The server will start at `http://127.0.0.1:8000`

You should see:
```
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000
```

### 3. Test API Endpoints Manually (Optional)

Open another terminal and test the endpoints:

```bash
# Test account endpoint
curl -H "Authorization: Bearer test_token" http://127.0.0.1:8000/account

# Test search endpoint  
curl -H "Authorization: Bearer test_token" "http://127.0.0.1:8000/search?query=Ed%20Sheeran&type=track"

# Test playlist endpoint
curl -H "Authorization: Bearer test_token" "http://127.0.0.1:8000/playlist?id=B0FBL3CC8M"
```

### 4. Configure Your Melody-Migrate Project

Create a `.env.local` file in your Melody-Migrate project:

```bash
cd c:\Users\peter\git_projects\Melody-Migrate
echo NEXT_PUBLIC_AMAZON_MUSIC_API_URL=http://127.0.0.1:8000 > .env.local
echo NEXT_PUBLIC_AMAZON_MUSIC_TOKEN=test_token_123 >> .env.local
```

### 5. Install Node.js Dependencies and Run Tests

```bash
cd c:\Users\peter\git_projects\Melody-Migrate
npm install node-fetch

# Run simple API test first
node test-amazon-music-simple.js

# Then run full implementation test (requires TypeScript setup)
npx ts-node test-amazon-music.js
```

Expected output:
```
🎵 Testing Amazon Music API Implementation...

1. Testing Login...
   Login successful: true

2. Testing Get Playlists...
   Found 2 playlists:
   - My Music (library)
   - My Favorites (B0FBL3CC8M)

3. Testing Get Songs from Library...
   Found 2 songs in library:
   - Shape of You by Ed Sheeran
   - Blinding Lights by The Weeknd

4. Testing Search for Song...
   Search result ID: B077F6QG2S

5. Testing Create Playlist...
   Created playlist with ID: NEW_1

✅ All tests completed successfully!
```

### 6. Integration Testing with Your App

Start your Next.js development server:

```bash
cd c:\Users\peter\git_projects\Melody-Migrate
npm run dev
```

Navigate to your app and test the Amazon Music integration through the UI.

## Mock Data Available

The test server includes:

**Tracks:**
- "Shape of You" by Ed Sheeran (ID: B077F6QG2S)
- "Blinding Lights" by The Weeknd (ID: B08XYZ123A)

**Playlists:**
- "My Favorites" (ID: B0FBL3CC8M)

## Key Findings from Code Analysis

### ✅ **What Works:**
- The amazon-music project provides a solid API client structure
- Our mock server approach is correct since it's a CLI tool, not a server
- Error handling patterns match the real API expectations

### ⚠️ **Security Issues Found:**
- Hardcoded credentials in the original code (Critical)
- Path traversal vulnerabilities (High)
- SSRF potential (High)

### 🔧 **Test Setup Compatibility:**
- Mock server endpoints match the expected API structure
- Authentication flow is compatible
- Response formats align with the client expectations

## Troubleshooting

### Server Won't Start
- Check if port 8000 is already in use
- Try a different port: `uvicorn test_server:app --port 8001`

### Authentication Errors
- Ensure you're using "Bearer test_token_123" format
- Token validation is now stricter in the updated mock server

### Connection Refused
- Verify the server is running on http://127.0.0.1:8000
- Check firewall settings

### TypeScript Errors
- Run the simple Node.js test first: `node test-amazon-music-simple.js`
- Install missing dependencies: `npm install node-fetch`
- For TypeScript: `npm install @types/node ts-node typescript`

## Next Steps

1. Test error handling by stopping the server mid-request
2. Test with invalid tokens
3. Test rate limiting scenarios
4. Add more mock data for comprehensive testing
5. Test playlist transfer functionality between services