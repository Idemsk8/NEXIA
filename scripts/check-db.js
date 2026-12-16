const {MongoClient}=require('mongodb'); const c=new MongoClient(require('../config/db')); c.connect().then(()=>console.log('MongoDB OK')).finally(()=>c.close());
