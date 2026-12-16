const mongoose=require('mongoose'); module.exports=mongoose.model('User',new mongoose.Schema({username:{type:String,required:true,unique:true},passwordHash:{type:String,required:true}}));
