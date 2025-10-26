import React, { useEffect, useState } from "react";
import "./App.css";

const countryTimezones: { [key: string]: number } = {
  Berlin: 60,
  Bangladesh: 360,
  Finland: 120,
  London: 0,
  Moscow: 180,
  'New York': -300,
  Paris: 60,
  Tokyo: 540,
};

interface ClockProps {
  timezoneOffset: number;
  label: string;
  size?: number;
}

interface WeatherData {
  temp: number;
  description: string;
  icon: string;
}

const Clock: React.FC<ClockProps> = ({ timezoneOffset, label, size = 400 }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const localOffset = now.getTimezoneOffset();
      const utcTime = now.getTime() + localOffset * 60 * 1000;
      setTime(new Date(utcTime + timezoneOffset * 60 * 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [timezoneOffset]);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const handLengths = {
    hour: size * 0.25,
    minute: size * 0.35,
    second: size * 0.4,
  };

  const numbers = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <div className="clock" style={{ width: size, height: size }}>
        {numbers.map((num) => {
          const angle = (num * 30 - 90) * (Math.PI / 180);
          const radius = size / 2 - 30;
          const x = size / 2 + radius * Math.cos(angle);
          const y = size / 2 + radius * Math.sin(angle);
          return (
            <div key={num} className="clock-number" style={{ left: x, top: y }}>
              {num}
            </div>
          );
        })}
        <div
          className="hand hour"
          style={{
            height: `${handLengths.hour}px`,
            transform: `translate(-50%, -100%) rotate(${hours * 30 + minutes * 0.5}deg)`,
          }}
        />
        <div
          className="hand minute"
          style={{
            height: `${handLengths.minute}px`,
            transform: `translate(-50%, -100%) rotate(${minutes * 6}deg)`,
          }}
        />
        <div
          className="hand second"
          style={{
            height: `${handLengths.second}px`,
            transform: `translate(-50%, -100%) rotate(${seconds * 6}deg)`,
            backgroundColor: "red",
          }}
        />
      </div>
      {label && <div className="clock-label">{label}</div>}
    </div>
  );
};

export default function App() {
  const [showSecondary, setShowSecondary] = useState(false);
  const [secondaryCountry, setSecondaryCountry] = useState("Bangladesh");
  const [digitalTime, setDigitalTime] = useState(new Date());
  const [secondaryDigitalTime, setSecondaryDigitalTime] = useState(new Date());
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [secondaryWeather, setSecondaryWeather] = useState<WeatherData | null>(null);

  // Main digital clock (Finland)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
      setDigitalTime(new Date(utcTime + countryTimezones.Finland * 60 * 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Main weather (Finland)
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(`http://localhost:3001/weather/Helsinki`);
        const data = await res.json();
        setWeather({
          temp: data.current.temp_c,
          description: data.current.condition.text,
          icon: `https:${data.current.condition.icon}`,
        });
      } catch (err) {
        console.error("Weather fetch error", err);
      }
    };
    fetchWeather();
    const interval = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Secondary clock & weather
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
      setSecondaryDigitalTime(new Date(utcTime + countryTimezones[secondaryCountry] * 60 * 1000));
    };

    const fetchSecondaryWeather = async () => {
      try {
        const res = await fetch(`http://localhost:3001/weather/${secondaryCountry}`);
        const data = await res.json();
        setSecondaryWeather({
          temp: data.current.temp_c,
          description: data.current.condition.text,
          icon: `https:${data.current.condition.icon}`,
        });
      } catch (err) {
        console.error("Secondary weather fetch error", err);
      }
    };

    updateTime();
    fetchSecondaryWeather();
    const interval = setInterval(updateTime, 1000);
    const weatherInterval = setInterval(fetchSecondaryWeather, 10 * 60 * 1000);

    return () => {
      clearInterval(interval);
      clearInterval(weatherInterval);
    };
  }, [secondaryCountry]);

  return (
    <div className="clock-container">

      {/* Main digital clock */}
      <div className="digital-clock-container">
        <div className="digital-clock">
          <div>{digitalTime.toLocaleTimeString("en-GB")}</div>
          <div>
            {digitalTime.toLocaleDateString("en-GB", {
              weekday: "long",
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </div>
          {weather && (
            <div className="weather">
              <img src={weather.icon} alt={weather.description} />
              <span>
                {weather.temp}°C, {weather.description}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main analog clock */}
      <div className="main-clock-wrapper">
        <div onClick={() => setShowSecondary(!showSecondary)}>
          <Clock timezoneOffset={countryTimezones.Finland} label="Finland" />
        </div>

        {/* Secondary analog + dropdown + digital clock */}
        {showSecondary && (
          <div className="secondary-clock-wrapper">
            <Clock timezoneOffset={countryTimezones[secondaryCountry]} label="" size={180} />

            <select
              className="timezone-select"
              value={secondaryCountry}
              onChange={(e) => setSecondaryCountry(e.target.value)}
            >
              {Object.keys(countryTimezones)
                .filter((c) => c !== "Finland")
                .map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
            </select>

            <div className="digital-clock secondary">
              <div>{secondaryDigitalTime.toLocaleTimeString("en-GB")}</div>
              <div>
                {secondaryDigitalTime.toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>
              {secondaryWeather && (
                <div className="weather">
                  <img src={secondaryWeather.icon} alt={secondaryWeather.description} />
                  <span>
                    {secondaryWeather.temp}°C, {secondaryWeather.description}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
