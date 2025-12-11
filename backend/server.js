const express = require('express');
const cors = require('cors');
const { initDb } = require('./db');
const tasksRoutes = require('./tasksRoutes');
require('./seed');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

initDb();

app.get('/', (req, res) => {
  res.json({ message: 'Task/Todo Manager API is running' });
});

app.use('/', tasksRoutes);

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
