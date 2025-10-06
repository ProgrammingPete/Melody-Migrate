# Testing Amazon Music Integration

This guide explains how to test your Amazon Music integration using the hosted API at https://amazon-music-api.vercel.app.

## Prerequisites

- Node.js installed
- Valid Amazon Music Premium account
- Amazon Music API access token

## Step-by-Step Testing Guide

### 1. Get Your Amazon Music API Token

Visit https://amazon-music-api.vercel.app/login to get your authentication token.

**Important:** You need a premium Amazon Music account for the API to work.

### 2. Configure Your Environment

Update your `.env.local` file:

```bash
cd c:\Users\peter\git_projects\Melody-Migrate
```

Edit `.env.local`:
```
NEXT_PUBLIC_AMAZON_MUSIC_API_URL=https://amazon-music-api.vercel.app
NEXT_PUBLIC_AMAZON_MUSIC_TOKEN=your_actual_token_here
```

### 3. Test API Connection

Run the simple API test:

```bash
# Update the token in test-amazon-music-simple.js first
node test-amazon-music-simple.js
```

Expected output with valid token:
```
🎵 Testing Amazon Music Mock API...

1. Testing /account endpoint...
   Status: 200
   Response: {
     "account": {
       "name": "Your Name",
       "country": "US"
     }
   }

2. Testing /search endpoint...
   Status: 200
   Found tracks: 10

3. Testing /playlist endpoint...
   Status: 200
   Playlist name: "My Favorites"
   Track count: 25

✅ All API tests passed!
```

### 4. Test Full Implementation

```bash
# Update the token in test-amazon-music.js first
node test-amazon-music.js
```

Expected output:
```
🎵 Testing Amazon Music API Implementation...

1. Testing Login...
   Login successful: true

2. Testing Get Playlists...
   Found 5 playlists:
   - My Music (library)
   - My Favorites (B0FBL3CC8M)
   - Road Trip Mix (B1ABC123XY)

3. Testing Get Songs from Library...
   Found 150 songs in library:
   - Shape of You by Ed Sheeran
   - Blinding Lights by The Weeknd

4. Testing Search for Song...
   Search result ID: B077F6QG2S

5. Testing Create Playlist...
   Created playlist with ID: B2XYZ789AB

✅ All tests completed successfully!
```

### 5. Integration Testing with Your App

Start your Next.js development server:

```bash
npm run dev
```

Navigate to your app and test the Amazon Music integration through the UI.

## API Endpoints Used

The integration uses these hosted API endpoints:

- `GET /account` - Get authenticated account info
- `GET /search?query={query}&type={type}` - Search Amazon Music
- `GET /playlist?id={playlist_id}` - Get playlist details
- `POST /playlist` - Create new playlist

## Authentication

All requests require a Bearer token in the Authorization header:
```
Authorization: Bearer your_amazon_music_token_here
```

## Troubleshooting

### Invalid Token Error (401/422)
- Get a new token from https://amazon-music-api.vercel.app/login
- Ensure you have a premium Amazon Music account
- Check that the token is correctly set in your environment

### Rate Limiting (429)
- The API has rate limits to prevent abuse
- Wait a few minutes before retrying
- Consider implementing retry logic with exponential backoff

### Access Forbidden (403)
- Your token may have expired
- Check your Amazon Music subscription status
- Regenerate your token

### Connection Issues
- Verify internet connectivity
- Check if the hosted API is accessible: https://amazon-music-api.vercel.app
- Ensure firewall/proxy settings allow HTTPS requests

## Security Notes

- Never commit your actual token to version control
- Use environment variables for sensitive data
- The token provides access to your Amazon Music account
- Regenerate tokens periodically for security

## Next Steps

1. Test playlist transfer functionality between services
2. Test error handling scenarios
3. Implement proper token refresh logic
4. Add comprehensive error messages for users
5. Test with large playlists and libraries