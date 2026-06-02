const express = require('express');
const app = express();
const port = 3000;

//middleware: parsing
app.use(express.json());

//importing routes
const koperasiRoutes = require('./routes/koperasi');
app.use('/api/koperasi', koperasiRoutes);

//router dasar
app.get('/', (req, res) => {
    res.send('Welcome to Koperasi API');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});