const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const documentRoutes = require('./routes/document');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/documents', documentRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});