const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hola, este es el primer backend de Pedro Vitery');
});

app.get('/api/info', (req, res) => {
  res.json({ proyecto: 'clase10-mi-primer-backend', autor: 'Pedro Vitery' });
});

app.listen(PORT, () => {
  console.log('Servidor corriendo en http://localhost:' + PORT);
});
