const express = require("express");

const routes = require("./routes");

const app = express();

app.use(express.json());

app.use(routes);

const errorHandler = require("./middlewares/errorHandler");

app.use(errorHandler);

module.exports = app;