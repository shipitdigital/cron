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

// Make the first request immediately
makeRequest();

// Then make a request every minute
setInterval(makeRequest, 60 * 1000);
