const express = require("express");
const app = express();
const loginroute = require("./routes/login");
const signuproute = require("./routes/signup");

app.get("/", (req, res) => {
  res.send("Welcome to the Home Page");
});

app.use("/login", loginroute);
app.use("/signup", signuproute);

app.get("/display/:uname/:pass", (req, res) => {
  const username = req.params.uname;
  const password = req.params.pass;
  res.send(`Username: ${username}, Password: ${password}`);
});

app.listen(8000);
