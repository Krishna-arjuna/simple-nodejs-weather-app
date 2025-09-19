import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import fetch from "node-fetch";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const PORT = process.env.PORT || 3000;

// ✅ Replace with your OpenWeatherMap API key
const API_KEY = "18e5035147e9b2e08f6d21334b6a7c98";

// ✅ Enable CORS
app.use(cors());

// ✅ Serve static frontend files from "public" folder
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post("/get-weather", async (req, res) => {
  const city = req.body.city;

  if (!city) {
    return res.json({ error: "Please enter a city name" });
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    const data = await response.json();

    if (data.cod !== 200) {
      return res.json({ error: data.message });
    }

    const weatherData = {
      city: data.name,
      description: data.weather[0].description,
      temperature: data.main.temp,
      icon: data.weather[0].icon, // ✅ icon code
    };

    res.json({ weather: weatherData });

  } catch (error) {
    console.error(error);
    res.json({ error: "Failed to fetch weather data" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
