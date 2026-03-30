 console.log("✅ weather routes loaded");

const express = require("express");
const axios = require("axios");

const router = express.Router();

router.get("/weather/:city", async (req, res) => {
  const { city } = req.params;

  try {
    const url = `http://api.weatherapi.com/v1/current.json?key=${process.env.API_KEY}&q=${city}`;

    const response = await axios.get(url);

    res.json(response.data);
  } catch (err) {
    console.log(err.response?.data || err.message);
    res.status(500).json({ error: "Weather fetch failed" });
  }
});

//OPTIONAL: COORDS ROUTE
router.get("/coords/:lat/:lon", async (req, res) => {
  const { lat, lon } = req.params;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.API_KEY}&units=metric`;

    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Location error" });
  }
});

module.exports = router;