const env=require('./config/env');
const express=require('express');
const mongoose=require('mongoose');
const app=express();
app.disable('x-powered-by');
app.use(express.json({limit:'16kb'}));
app.get('/',(req,res)=>res.json({message:'Auth security API is running'}));
app.use('/api/auth',require('./routes/auth'));
app.use((err,req,res,next)=>{if(err.status===400 || err.status===413)return res.status(err.status).json({message:'Invalid request body'});console.error(err.message);res.status(500).json({message:'Internal server error'});});
async function start(){await mongoose.connect(env.MONGO_URI);await Promise.all([require('./models/user').init(),require('./models/refresh-token').init()]);app.listen(Number(env.PORT||3000),()=>console.log(`Server running on port ${env.PORT||3000}; MongoDB connected`));}
start().catch(e=>{console.error(e.message);process.exit(1);});
