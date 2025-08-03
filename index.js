const https = require('https');

const options = {
  hostname: 'adhd-next.vercel.app',
  path: '/api/cron',
  method: 'GET',
};

const makeRequest = () => {
  const req = https.request(options, (res) => {
    console.log(`statusCode: ${res.statusCode}`);

    res.on('data', (d) => {
      process.stdout.write(d);
    });
  });

  req.on('error', (error) => {
    console.error(error);
  });

  req.end();
};

// Initialize lastUtcMinute with the current UTC minute
let lastUtcMinute = new Date().getUTCMinutes();

// Make the first request immediately
makeRequest();

// Check every 3 seconds if the UTC minute has changed
setInterval(() => {
  const currentUtcMinute = new Date().getUTCMinutes();
  if (currentUtcMinute !== lastUtcMinute) {
    makeRequest();
    lastUtcMinute = currentUtcMinute;
  }
}, 3 * 1000);
