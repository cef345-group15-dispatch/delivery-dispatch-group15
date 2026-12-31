const express = require('express');
const ridersRoutes = require('./riders/riders.routes');
const { errorHandler } = require('./errors');

const app = express();

app.use(express.json());
app.use('/', ridersRoutes);
app.use(errorHandler);

module.exports = app;
