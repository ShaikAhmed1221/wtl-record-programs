const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

app.get("/students", function (req, res) {
  fs.readFile(__dirname + "/" + "students.json", "utf8", function (err, data) {
    var marksdata = JSON.parse(data);
    res.send(JSON.stringify(marksdata));
  });
});
app.get("/imarks", function (req, res) {
  fs.readFile(__dirname + "/" + "imarks.json", "utf8", function (err, data) {
    var marksdata = JSON.parse(data);
    res.send(JSON.stringify(marksdata));
  });
});
app.get("/emarks", function (req, res) {
  fs.readFile(__dirname + "/" + "emarks.json", "utf8", function (err, data) {
    var marksdata = JSON.parse(data);
    res.send(JSON.stringify(marksdata));
  });
});

app.listen(8080);
