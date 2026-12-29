const express = require('express');

const app = express();
app.use(express.json());
app.use('/zones', require('./routes/zones.routes'));
app.use('/deliveries', require('./routes/deliveries.routes'));
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});