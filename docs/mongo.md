mongosh

use nexia

db.cars.insertOne({name:"Nexia N150"})

db.cars.find({name:"Nexia N150"})

db.cars.find({name:{$regex:"Nexia"}})
