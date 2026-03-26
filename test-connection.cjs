const https = require('https');

const options = {
  hostname: 'tec2-12.myshopify.com',
  port: 443,
  path: '/app_dev/unstable/graphql.json',
  method: 'GET',
  timeout: 5000 // 5秒超时
};

console.log('Testing connection to tec2-12.myshopify.com (Pure Node.js)...');
const req = https.request(options, (res) => {
  console.log(`\n✅ Success! Connected with status code: ${res.statusCode}`);
  console.log('Your Node.js environment CAN reach Shopify servers without a proxy.');
});

req.on('timeout', () => {
  req.destroy();
  console.log('\n❌ FAILED: Connection timed out (ETIMEDOUT).');
  console.log('Reason: Your Node.js is NOT going through your VPN/Proxy.');
});

req.on('error', (error) => {
  console.error('\n❌ FAILED: Error connecting:');
  console.error(error.message);
});

req.end();
