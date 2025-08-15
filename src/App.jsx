import React, { useState } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Grid,
  Box
} from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import DeviceThermostatIcon from "@mui/icons-material/DeviceThermostat";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AirIcon from "@mui/icons-material/Air";
import CompressIcon from "@mui/icons-material/Compress";
import "./Box.css";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "e8a1213dc2459e2b9f4773ee4db268ff"; // Your API key

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="box123">
    <Box
      sx={{
        height: "100vh",
        width: "600px",
        display: "flex",
        justifyContent: "center", // horizontal center
        alignItems: "center", // vertical center
        background: "linear-gradient(135deg, #e0f7fa 0%, #80deea 100%)",
        flexDirection: "column",
        padding: 2
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#1976d2" }}
      >
        Weather App 🌦
      </Typography>

      <Box display="flex" gap="10px" mb={3} width="100%" maxWidth="400px">
        <TextField
          fullWidth
          label="Enter city name"
          variant="outlined"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={fetchWeather}
          sx={{ minWidth: "100px" }}
        >
          Search
        </Button>
      </Box>

      {loading && (
        <Box textAlign="center">
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Typography color="error" align="center">
          {error}
        </Typography>
      )}

      {weather && (
        <Card
          sx={{
            background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
            color: "#fff",
            borderRadius: "15px",
            marginTop: 2,
            width: "100%",
            maxWidth: "400px"
          }}
        >
          <CardContent>
            <Box textAlign="center" mb={2}>
              <Typography variant="h5" fontWeight="bold">
                {weather.name}, {weather.sys.country}
              </Typography>
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="Weather Icon"
              />
              <Typography variant="subtitle1">
                {weather.weather[0].description.toUpperCase()}
              </Typography>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <DeviceThermostatIcon />
                  <Typography>Temp: {weather.main.temp}°C</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <WbSunnyIcon />
                  <Typography>
                    Feels Like: {weather.main.feels_like}°C
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <WbSunnyIcon />
                  <Typography>Max: {weather.main.temp_max}°C</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <WbSunnyIcon />
                  <Typography>Min: {weather.main.temp_min}°C</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <WaterDropIcon />
                  <Typography>Humidity: {weather.main.humidity}%</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <AirIcon />
                  <Typography>Wind: {weather.wind.speed} m/s</Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box display="flex" alignItems="center" gap={1}>
                  <CompressIcon />
                  <Typography>
                    Pressure: {weather.main.pressure} hPa
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}
    </Box>
    </div>
  );
}
