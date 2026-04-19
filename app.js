const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

app.get('/hello', (req, res) => {
  res.send('<h1>Hello Express</h1>');
});

app.get('/api/songs', (req, res) => {
  const songs = [
    {
      title: 'Uptown Funk',
      artist: 'Bruno Mars',
      rating: 10,
      genre: ['fun', 'boogie']
    },
    {
      title: 'Hello',
      artist: 'Adele',
      rating: 9,
      genre: ['pop']
    }
  ];

  res.json(songs);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});