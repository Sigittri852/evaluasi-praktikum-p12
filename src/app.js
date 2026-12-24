require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const praktikumRoutes = require('./routes/praktikumRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api', praktikumRoutes);

app.listen(PORT, () => {
  console.log('[' + process.env.APP_NAME + '] Server berjalan di http://localhost:' + PORT);
});