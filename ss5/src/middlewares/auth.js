const jwt = require('jsonwebtoken');
const env = require('../config/env');
module.exports = (req,res,next)=>{
  const match = /^Bearer (\S+)$/i.exec(req.headers.authorization || '');
  if (!match) return res.status(401).json({message:'Missing Bearer token'});
  try {
    const payload = jwt.verify(match[1],env.JWT_ACCESS_SECRET,{algorithms:['HS256']});
    if (payload.type !== 'access') throw new Error('Wrong token type');
    req.user = payload;
  } catch { return res.status(401).json({message:'Invalid or expired access token'}); }
  next();
};
