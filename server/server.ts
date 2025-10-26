import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";


dotenv.config();

const app = express();
const PORT = 3001;
const API_KEY = process.env.WEATHER_API_KEY;

app.use(cors());

const cache: Record<string, { data: any; timestamp: number }> = {};

app.get("/weather/:city", async (req, res) => {
  const city = req.params.city;

  if (cache[city] && Date.now() - cache[city].timestamp < 10 * 60 * 1000) {
    return res.json(cache[city].data);
  }

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
    );
    const data = await response.json();
    cache[city] = { data, timestamp: Date.now() };
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

app.listen(PORT, () => console.log(`Weather proxy server running on port ${PORT}`));
