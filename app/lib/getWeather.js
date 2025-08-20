import axios from "axios";

export async function getWeather(city, state, country) {
  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  const location = `${city},${state},${country}`;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    return response.data;
  } catch (err) {
    console.error("Weather fetch error:", err.message);
    return null;
  }
}
