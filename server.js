const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(__dirname)); // ← WAJIB agar folder bisa diakses

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(5500, () => {
    console.log('Server running at http://localhost:5500');
});
