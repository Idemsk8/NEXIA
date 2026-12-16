const router=require('express').Router(); router.get('/',(req,res)=>res.render('catalog',{title:'Каталог',items:[]})); module.exports=router;
