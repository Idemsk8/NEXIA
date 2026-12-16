const router=require('express').Router(); router.get('/register',(req,res)=>res.render('auth',{title:'Регистрация',action:'register',error:''})); module.exports=router;
