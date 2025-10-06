// Quick verification that Amazon Music integration uses hosted API
const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Amazon Music Integration Configuration...\n');

// Check environment configuration
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const apiUrl = envContent.match(/NEXT_PUBLIC_AMAZON_MUSIC_API_URL="([^"]+)"/);
    
    if (apiUrl && apiUrl[1] === 'https://amazon-music-api.vercel.app') {
        console.log('✅ Environment configured for hosted API');
        console.log(`   API URL: ${apiUrl[1]}`);
    } else {
        console.log('❌ Environment not configured correctly');
        console.log('   Expected: https://amazon-music-api.vercel.app');
        console.log(`   Found: ${apiUrl ? apiUrl[1] : 'not set'}`);
    }
} else {
    console.log('⚠️  .env.local file not found');
}

// Check implementation file
const implPath = path.join(__dirname, 'src', 'app', 'amazon-music', 'index.ts');
if (fs.existsSync(implPath)) {
    const implContent = fs.readFileSync(implPath, 'utf8');
    
    if (implContent.includes('https://amazon-music-api.vercel.app')) {
        console.log('✅ Implementation uses hosted API as fallback');
    } else {
        console.log('❌ Implementation missing hosted API fallback');
    }
    
    if (implContent.includes('process.env.NEXT_PUBLIC_AMAZON_MUSIC_API_URL')) {
        console.log('✅ Implementation reads API URL from environment');
    } else {
        console.log('❌ Implementation not reading API URL from environment');
    }
} else {
    console.log('❌ Amazon Music implementation file not found');
}

console.log('\n📋 Next Steps:');
console.log('1. Get your token from: https://amazon-music-api.vercel.app/login');
console.log('2. Update NEXT_PUBLIC_AMAZON_MUSIC_TOKEN in .env.local');
console.log('3. Run: node test-amazon-music-simple.js');
console.log('4. Start your app: npm run dev');