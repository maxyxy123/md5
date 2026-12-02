const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {createHash,randomUUID} = require('node:crypto');
const env = require('../config/env');
const User = require('../models/user');
const RefreshToken = require('../models/refresh-token');
const hash = token => createHash('sha256').update(token).digest('hex');
const access = user => jwt.sign({userId:String(user._id),role:user.role,type:'access'},env.JWT_ACCESS_SECRET,{algorithm:'HS256',expiresIn:env.JWT_ACCESS_EXPIRES_IN,jwtid:randomUUID()});
function credentials(req){
  const {email,password} = req.body || {};
  if(typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || typeof password !== 'string' || password.length<8 || Buffer.byteLength(password)>72) return null;
  return {email:email.trim().toLowerCase(),password};
}
exports.register = async(req,res)=>{
  const c=credentials(req); if(!c) return res.status(400).json({message:'Invalid email or password (8+ characters, max 72 bytes)'});
  try {const user=await User.create({email:c.email,passwordHash:await bcrypt.hash(c.password,12)}); return res.status(201).json({userId:user.id,email:user.email,role:user.role});}
  catch(e){if(e.code===11000)return res.status(409).json({message:'Email already exists'});throw e;}
};
exports.login = async(req,res)=>{
  const c=credentials(req); if(!c)return res.status(400).json({message:'Invalid credentials format'});
  const user=await User.findOne({email:c.email}).select('+passwordHash');
  if(!user || !await bcrypt.compare(c.password,user.passwordHash))return res.status(401).json({message:'Invalid email or password'});
  const refreshToken=jwt.sign({userId:user.id,type:'refresh'},env.JWT_REFRESH_SECRET,{algorithm:'HS256',expiresIn:env.JWT_REFRESH_EXPIRES_IN,jwtid:randomUUID()});
  await RefreshToken.create({userId:user.id,tokenHash:hash(refreshToken),expiresAt:new Date(jwt.decode(refreshToken).exp*1000)});
  res.json({accessToken:access(user),refreshToken});
};
function verifyRefresh(token){try{if(typeof token!=='string')return null;const p=jwt.verify(token,env.JWT_REFRESH_SECRET,{algorithms:['HS256']});return p.type==='refresh'?p:null;}catch{return null;}}
exports.refresh = async(req,res)=>{
  const token=req.body?.refreshToken;const p=verifyRefresh(token);
  if(!p)return res.status(401).json({message:'Invalid or expired refresh token'});
  const session=await RefreshToken.findOne({tokenHash:hash(token),userId:p.userId,expiresAt:{$gt:new Date()}});
  const user=session && await User.findById(p.userId);
  if(!user)return res.status(401).json({message:'Refresh token revoked or user missing'});
  res.json({accessToken:access(user)});
};
exports.logout=async(req,res)=>{
  const token=req.body?.refreshToken;const p=verifyRefresh(token);
  if(!p)return res.status(401).json({message:'Invalid refresh token'});
  await RefreshToken.deleteOne({tokenHash:hash(token),userId:p.userId});res.json({message:'Logged out'});
};
