const mongoose = require('mongoose');
module.exports = mongoose.model('User',new mongoose.Schema({email:{type:String,required:true,unique:true},passwordHash:{type:String,required:true,select:false},role:{type:String,default:'user'}},{timestamps:true}));
