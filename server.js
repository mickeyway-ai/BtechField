require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT;

app.get('/', (req, res) => {
  res.send('My Week 2 API !');
});

app.post('/user', (req, res) => {
  const { name, email,} = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    // Perform registration logic here (e.g., save user to database)
    res.status(201).json({ message: `Hello, ${name}!` });
});

app.get('/user/:id', (req, res) => {

  res.json({id: req.params.id});

  
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
