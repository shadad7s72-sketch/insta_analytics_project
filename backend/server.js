require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const IG_USER_ID = process.env.IG_USER_ID;

app.use(express.json());

// =======================
// 📌  Get Instagram Profile
// =======================
app.get('/api/profile', async (req, res) => {
  try {
    const fields = 'id,username,account_type,media_count';
    const url = `https://graph.facebook.com/v18.0/${IG_USER_ID}?fields=${fields}&access_token=${ACCESS_TOKEN}`;
    const r = await axios.get(url);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: e.response?.data || e.message });
  }
});

// =======================
// 📌  Get Media
// =======================
app.get('/api/media', async (req, res) => {
  try {
    const url = `https://graph.facebook.com/v18.0/${IG_USER_ID}/media?fields=id,caption,media_type,media_url,permalink,timestamp&access_token=${ACCESS_TOKEN}`;
    const r = await axios.get(url);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: e.response?.data || e.message });
  }
});

// =======================
// 📌 Render-compatible PORT
// =======================
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
