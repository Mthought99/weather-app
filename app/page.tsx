'use client';

import { useState } from "react";
import { getWeather } from "@/app/lib/getWeather";
import { WeatherData } from "./WeatherData";

export default function Home() {
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);


  const fetchWeather = async () => {
    const data = await getWeather(city, state, country);
    setWeather(data);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6 text-blue-900">🌤️ Weather Forecast</h1>
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={e => setCity(e.target.value)}
          className="border px-4 py-2 w-full rounded"
        />
        <input
          type="text"
          placeholder="State"
          value={state}
          onChange={e => setState(e.target.value)}
          className="border px-4 py-2 w-full rounded"
        />
        <input
          type="text"
          placeholder="Country (e.g. US, NG)"
          value={country}
          onChange={e => setCountry(e.target.value)}
          className="border px-4 py-2 w-full rounded"
        />
        <button
          onClick={fetchWeather}
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition"
        >
          Get Weather
        </button>
      </div>

      {weather && (
        <div className="mt-8 bg-white p-6 rounded-xl shadow-md w-full max-w-md text-center text-black space-y-2">
          <h2 className="text-2xl font-semibold">{weather.name}</h2>
          <p className="text-lg">🌡️ Temp: {weather.main.temp}°C</p>
          <p>📝 Condition: {weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>💨 Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </main>
  );
}
