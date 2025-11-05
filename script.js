async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  try {
    const res = await fetch(`/weather/${city}`);
    const data = await res.json();

    if (data.error) {
      resultDiv.innerHTML = `<p>${data.error}</p>`;
      return;
    }

    document.getElementById("cityName").textContent = city;
    document.getElementById("condition").textContent = `Condition: ${data.condition}`;
    document.getElementById("temp").textContent = `Temperature: ${data.temperature} °C`;
    document.getElementById("humidity").textContent = `Humidity: ${data.humidity}%`;
    document.getElementById("wind").textContent = `Wind Speed: ${data.wind} km/h`;

  } catch (err) {
    resultDiv.innerHTML = "<p>Unable to fetch weather data.</p>";
  }
}