async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const days = document.getElementById("daysInput").value.trim();
  const weatherCard = document.getElementById("weatherCard");
  const forecastContainer = document.getElementById("forecastContainer");

  if (!city || !days) {
    alert("Please enter city and forecast days!");
    return;
  }

  try {
    const res = await fetch(`http://localhost:8080/weather/forecast?city=${city}&days=${days}`);
    const data = await res.json();

    // Clear previous
    weatherCard.innerHTML = "";
    forecastContainer.innerHTML = "";

    // Current weather
    const w = data.weatherResponse;
    const currentHTML = `
      <div class="weather-left">
        <h1>${w.temperature}°C</h1>
        <p>${w.condition}</p>
        <p><span class="temp-label">Feels Like Hot</span></p>
        <p>${w.city}, ${w.region}, ${w.country}</p>
        <p><small>Last Updated: ${new Date().toLocaleString()}</small></p>
      </div>
      <div class="weather-right">
        <h2>🌍 Weather Info</h2>
        <p><b>Condition:</b> ${w.condition}</p>
        <p><b>Region:</b> ${w.region}</p>
        <p><b>Country:</b> ${w.country}</p>
      </div>
    `;
    weatherCard.innerHTML = currentHTML;

    // Forecast cards
    data.dayTemp.forEach(day => {
      const card = `
        <div class="forecast-card">
          <h3>${day.date}</h3>
          <p>Min: ${day.minTemp}°C</p>
          <p>Max: ${day.maxTemp}°C</p>
          <p>Avg: ${day.avgTemp}°C</p>
        </div>
      `;
      forecastContainer.innerHTML += card;
    });

  } catch (err) {
    console.error(err);
    alert("Error fetching weather data. Check console.");
  }
}
