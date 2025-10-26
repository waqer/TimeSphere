import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 3001;
const API_KEY = "YOUR_REAL_API_KEY"; // Replace with your WeatherAPI key

app.use(cors()); // allow all origins (adjust later for production)

// Weather endpoint
app.get("/weather/:city", async (req, res) => {
  const city = req.params.city;

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
    );
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

app.listen(PORT, () => {
  console.log(`Weather proxy server running on http://localhost:${PORT}`);
});
