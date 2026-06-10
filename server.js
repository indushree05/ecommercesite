const express = require('express');
const app = express();

app.get('/products', (req, res) => {
    res.json([
        { id: 1, name: 'Laptop', price: 50000 },
        { id: 2, name: 'Phone', price: 25000 }
    ]);
});

app.get('/health', (req, res) => {
    res.send('Backend is running');
});

app.get("/", (req, res) => {
  res.send("E-commerce API is running 🚀");
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});