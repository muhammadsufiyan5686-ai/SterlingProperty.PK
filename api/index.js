const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = "mongodb+srv://admin:admin1234@cluster0.h7tcwf1.mongodb.net/apnaproperty";

let isConnected = false;
async function connectDB() {
  if (isConnected) return;
  await mongoose.connect(MONGO_URI);
  isConnected = true;
}

const propertySchema = new mongoose.Schema({
  title: String,
  city: { type: String, default: "Lahore" },
  area: String,
  size: String,
  price: String,
  type: String,
  image: String,
  whatsapp: String
});

const Property = mongoose.models.Property || mongoose.model('Property', propertySchema);

app.get('/api/properties', async (req, res) => {
  try {
    await connectDB();
    const properties = await Property.find().sort({ _id: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/properties', async (req, res) => {
  try {
    await connectDB();
    const newProperty = new Property({
      ...req.body,
      image: req.body.image || "https://unsplash.com"
    });
    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}

module.exports = app;
