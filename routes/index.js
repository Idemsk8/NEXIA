const router=require('express').Router(); router.get('/',(req,res)=>(req.session.visited=true,res.render('index',{title:'NEXIA CLUB'}))); module.exports=router;
