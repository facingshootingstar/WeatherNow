// WeatherNow — Weather Dashboard (using wttr.in free API)
const WEATHER_ICONS = {'Sunny':'☀️','Clear':'🌙','Partly cloudy':'⛅','Cloudy':'☁️','Overcast':'☁️','Mist':'🌫️','Fog':'🌫️','Patchy rain possible':'🌦️','Light rain':'🌧️','Moderate rain':'🌧️','Heavy rain':'🌧️','Light snow':'🌨️','Heavy snow':'❄️','Thundery outbreaks possible':'⛈️','Patchy light rain with thunder':'⛈️','Moderate or heavy rain with thunder':'⛈️'};

function getIcon(desc) { return WEATHER_ICONS[desc] || '🌤️'; }

async function fetchWeather() {
    const city = document.getElementById('city').value.trim();
    if (!city) return;
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('weather-card').classList.add('hidden');
    document.getElementById('forecast').classList.add('hidden');

    try {
        const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
        const data = await res.json();
        const current = data.current_condition[0];

        document.getElementById('icon').textContent = getIcon(current.weatherDesc[0].value);
        document.getElementById('temp').textContent = current.temp_C;
        document.getElementById('desc').textContent = current.weatherDesc[0].value;
        document.getElementById('city-name').textContent = `${data.nearest_area[0].areaName[0].value}, ${data.nearest_area[0].country[0].value}`;

        document.getElementById('details').innerHTML = `
            <div class="detail"><div class="detail-val">💧 ${current.humidity}%</div><div class="detail-label">Humidity</div></div>
            <div class="detail"><div class="detail-val">💨 ${current.windspeedKmph} km/h</div><div class="detail-label">Wind</div></div>
            <div class="detail"><div class="detail-val">🌡️ ${current.FeelsLikeC}°C</div><div class="detail-label">Feels Like</div></div>
            <div class="detail"><div class="detail-val">👁️ ${current.visibility} km</div><div class="detail-label">Visibility</div></div>
        `;

        // Forecast
        const forecast = data.weather.slice(0, 5);
        document.getElementById('forecast-grid').innerHTML = forecast.map(d => {
            const date = new Date(d.date);
            const dayName = date.toLocaleDateString('en', {weekday: 'short'});
            const desc = d.hourly[4].weatherDesc[0].value;
            return `<div class="forecast-item"><div class="fc-day">${dayName}</div><div class="fc-icon">${getIcon(desc)}</div><div class="fc-temp">${d.maxtempC}° / ${d.mintempC}°</div><div class="fc-desc">${desc}</div></div>`;
        }).join('');

        document.getElementById('weather-card').classList.remove('hidden');
        document.getElementById('forecast').classList.remove('hidden');
    } catch (e) { alert('Could not fetch weather data. Check city name.'); }
    document.getElementById('loading').classList.add('hidden');
}

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            document.getElementById('city').value = `${pos.coords.latitude},${pos.coords.longitude}`;
            fetchWeather();
        });
    }
}

document.getElementById('city').addEventListener('keydown', e => { if (e.key === 'Enter') fetchWeather(); });
document.addEventListener('DOMContentLoaded', fetchWeather);
