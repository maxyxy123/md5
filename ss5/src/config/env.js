require('dotenv').config();
const env = process.env;
for (const key of ['MONGO_URI','JWT_ACCESS_SECRET','JWT_REFRESH_SECRET','JWT_ACCESS_EXPIRES_IN','JWT_REFRESH_EXPIRES_IN']) {
  if (!env[key]) throw new Error(`Missing ${key}`);
}
if (env.JWT_ACCESS_SECRET === env.JWT_REFRESH_SECRET || [env.JWT_ACCESS_SECRET,env.JWT_REFRESH_SECRET].some(s=>s.length<32)) throw new Error('Use distinct strong secrets');
module.exports = env;
