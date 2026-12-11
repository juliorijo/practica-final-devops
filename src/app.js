const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.type('text').send('Hola mundo');
});

module.exports = app;
