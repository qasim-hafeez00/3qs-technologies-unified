// Test script to verify WordPress connection
// Run with: node test-wordpress-connection.js

import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const testWordPressConnection = async () => {
  const baseUrl = process.env.WORDPRESS_API_URL;
  const username = process.env.WORDPRESS_USERNAME;
  const password = process.env.WORDPRESS_APPLICATION_PASSWORD;

  if (!baseUrl || !username || !password) {
    console.error('❌ Missing WordPress environment variables');
    console.log('Please check your .env file has:');
    console.log('- WORDPRESS_API_URL');
    console.log('- WORDPRESS_USERNAME');
    console.log('- WORDPRESS_APPLICATION_PASSWORD');
    return;
  }

  console.log('🔍 Testing WordPress connection...');
  console.log(`URL: ${baseUrl}`);
  console.log(`Username: ${username}`);

  try {
    // Test 1: Check if WordPress REST API is accessible
    console.log('\n📡 Testing REST API accessibility...');
    const publicResponse = await axios.get(`${baseUrl}/posts?per_page=1`);
    console.log('✅ WordPress REST API is accessible');
    console.log(`Found ${publicResponse.data.length} post(s)`);

    // Test 2: Test authenticated request
    console.log('\n🔐 Testing authenticated request...');
    const auth = Buffer.from(`${username}:${password}`).toString('base64');
    const authResponse = await axios.get(`${baseUrl}/posts`, {
      headers: {
        'Authorization': `Basic ${auth}`,
      },
    });
    console.log('✅ Authentication successful');
    console.log(`Retrieved ${authResponse.data.length} post(s)`);

    // Test 3: Test categories
    console.log('\n📂 Testing categories...');
    const categoriesResponse = await axios.get(`${baseUrl}/categories`);
    console.log('✅ Categories accessible');
    console.log(`Found ${categoriesResponse.data.length} categories`);

    console.log('\n🎉 WordPress integration is working correctly!');
    console.log('\nNext steps:');
    console.log('1. Start your development server: npm run dev');
    console.log('2. Test the API endpoints in your browser');
    console.log('3. Create some test content in WordPress');

  } catch (error) {
    console.error('\n❌ WordPress connection failed:');
    
    if (error.response) {
      console.error(`Status: ${error.response.status}`);
      console.error(`Error: ${error.response.data?.message || error.response.statusText}`);
      
      if (error.response.status === 401) {
        console.log('\n💡 Troubleshooting:');
        console.log('- Check your WordPress username');
        console.log('- Verify your application password');
        console.log('- Make sure you copied the password correctly (no spaces)');
      } else if (error.response.status === 404) {
        console.log('\n💡 Troubleshooting:');
        console.log('- Check your WORDPRESS_API_URL');
        console.log('- Make sure WordPress is installed');
        console.log('- Verify the REST API is enabled');
      }
    } else {
      console.error('Network error:', error.message);
      console.log('\n💡 Troubleshooting:');
      console.log('- Check your internet connection');
      console.log('- Verify your WordPress URL is correct');
      console.log('- Make sure your WordPress site is accessible');
    }
  }
};

testWordPressConnection();
