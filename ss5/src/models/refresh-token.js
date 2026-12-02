const mongoose = require('mongoose');
module.exports = mongoose.model('RefreshToken',new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,required:true,ref:'User'},tokenHash:{type:String,required:true,unique:true},expiresAt:{type:Date,required:true,index:{expires:0}}},{timestamps:true}));
