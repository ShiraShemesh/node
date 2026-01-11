const express = require('express');
const mongoose = require('mongoose');
const app = express();

const PORT = 3000;
app.use(express.json());


// כתובת החיבור - שנה את 'myDatabase' לשם מסד הנתונים שלך
const dbURI = 'mongodb://127.0.0.1:27017/producersDB';

mongoose.connect(dbURI)
  .then(() => console.log('התחברת בהצלחה ל-MongoDB!'))
  .catch((err) => console.error('שגיאת חיבור:', err));
// Connect to MongoDB (set MONGO_URI env var to override)
// mongoose.connect('mongodb://127.0.0.1:27017/productionDB')
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

const Producers = require('./Producers');

// GET /producers - list all producers
app.get('/producers', async (req, res) => {
  try {
    const producers = await Producers.find();
    res.status(200).json(producers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /producers - create a new producer
app.post('/producers', async (req, res) => {
  try {
    const { name, email, phoneNumber, description } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: 'name and email are required' });
    }
    const producer = new Producers({ name, email, phoneNumber, description });
    await producer.save();
    res.status(201).json(producer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, (error) => {
    if (!error)
        console.log(`Server is running on http://localhost:${PORT}/`);
    else
        console.log("Error occurred", error);
});
