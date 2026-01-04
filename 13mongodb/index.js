var MongoClient = require("mongodb").MongoClient;
var url = "mongodb://localhost:27017/myNewDatabase";
MongoClient.connect(url, function (err, db) {
  if (err) throw err;
  console.log("Database created!");
  db.close();
});
MongoClient.connect(url, function (err, db) {
  if (err) throw err;
  var dbo = db.db("myNewDatabase");
  dbo.createCollection("students", function (err, res) {
    if (err) throw err;
    console.log("Collection created!");
    db.close();
  });
});
