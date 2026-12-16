mongosh

use nexia

db.cars.insertOne({name:"Nexia N150"})

db.cars.find({name:"Nexia N150"})

db.cars.find({name:{$regex:"Nexia"}})

Упражнение: найти N150 и вывести только name.
