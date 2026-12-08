const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("¡Hola RONALDO desde DevOps CI/CD!");
});

module.exports = app;