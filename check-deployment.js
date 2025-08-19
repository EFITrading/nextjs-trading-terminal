console.log('🔍 DEPLOYMENT STATUS CHECK');
console.log('========================');

const services = [
  {
    name: 'Polygon API',
    url: 'https://api.polygon.io/v1/last/stocks/AAPL?apikey=kjZ4aLJbqHsEhWGOjWMBthMvwDLKd4wf',
    expected: 200
  },
  {
    name: 'Render Backend',
    url: 'https://trading-terminal-backend.onrender.com/health',
    expected: 200
  },
  {
    name: 'Vercel Frontend', 
    url: 'https://nextjs-trading-terminal.vercel.app',
    expected: 200
  }
];

const https = require('https');
const http = require('http');

async function checkService(service) {
  return new Promise((resolve) => {
    const protocol = service.url.startsWith('https:') ? https : http;
    
    const req = protocol.get(service.url, (res) => {
      const status = res.statusCode;
      const isWorking = status === service.expected;
      
      console.log(`${isWorking ? '✅' : '❌'} ${service.name}: ${status}`);
      resolve({ name: service.name, status, working: isWorking });
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${service.name}: ERROR - ${err.message}`);
      resolve({ name: service.name, status: 'ERROR', working: false, error: err.message });
    });
    
    req.setTimeout(10000, () => {
      req.destroy();
      console.log(`❌ ${service.name}: TIMEOUT`);
      resolve({ name: service.name, status: 'TIMEOUT', working: false });
    });
  });
}

async function checkAll() {
  console.log('Checking all services...\n');
  
  const results = await Promise.all(services.map(checkService));
  
  console.log('\n📊 SUMMARY:');
  console.log('===========');
  
  const working = results.filter(r => r.working).length;
  const total = results.length;
  
  console.log(`${working}/${total} services working`);
  
  if (working === total) {
    console.log('🎉 ALL SERVICES READY FOR DEPLOYMENT!');
  } else {
    console.log('⚠️  Some services need attention before deployment');
    
    results.filter(r => !r.working).forEach(service => {
      console.log(`   - ${service.name}: ${service.error || service.status}`);
    });
  }
}

checkAll();
