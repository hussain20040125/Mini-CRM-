const express = require('express');
const cors = require('cors');
const routes = require('./routes/index'); // Master route file load karein

const app = express();

app.use(cors());
app.use(express.json());

// Sabhi API routes ke aage '/api' lag jayega
app.use('/api', routes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Backend server & running on http://localhost:${PORT}`);
});