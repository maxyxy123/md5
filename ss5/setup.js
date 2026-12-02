const fs = require('node:fs');
const {randomBytes} = require('node:crypto');
if (fs.existsSync('.env')) { console.log('.env already exists'); process.exit(0); }
let env = fs.readFileSync('.env.example','utf8');
for (const key of ['JWT_ACCESS_SECRET','JWT_REFRESH_SECRET']) env = env.replace(key+'=',key+'='+randomBytes(48).toString('hex'));
fs.writeFileSync('.env',env,{mode:0o600});
console.log('Created .env');
