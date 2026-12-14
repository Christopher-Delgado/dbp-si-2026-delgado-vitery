const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hola, este es el primer backend de Christopher Delgado');
});

app.get('/api/estado', (req, res) => {
  res.json({ estado: 'activo', autor: 'Christopher Delgado' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
