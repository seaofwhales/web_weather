
const API_KEY = '203ff51aa08a428ebcbb26cd66ec9625';

const cities = [
    { name: 'Минск', lat: 53.9, lon: 27.5667 },
    { name: 'Москва', lat: 55.7558, lon: 37.6173 },
    { name: 'Париж', lat: 48.8566, lon: 2.3522 },
    { name: 'Нью-Йорк', lat: 40.7128, lon: -74.0060 },
    { name: 'Лондон', lat: 51.5074, lon: -0.1278 },
    { name: 'Токио', lat: 35.6762, lon: 139.6503 },
    { name: 'Берлин', lat: 52.5200, lon: 13.4050 },
    { name: 'Рим', lat: 41.9028, lon: 12.4964 },
    { name: 'Сидней', lat: -33.8688, lon: 151.2093 },
    { name: 'Дубай', lat: 25.2048, lon: 55.2708 }
];

const coordinatesInput = document.getElementById('coordinatesInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const citiesGrid = document.getElementById('citiesGrid');
const weatherCard = document.getElementById('weatherCard');
const cityName = document.getElementById('cityName');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weatherDescription');
const errorMessage = document.getElementById('errorMessage');
const loading = document.getElementById('loading');


function init() {
   
    cities.forEach(city => {
        const button = document.createElement('button');
        button.className = 'city-btn';
        button.textContent = city.name;
        button.addEventListener('click', () => {
            getWeatherByCoords(city.lat, city.lon);
        });
        citiesGrid.appendChild(button);
    });


    getWeatherBtn.addEventListener('click', () => {
        const coords = coordinatesInput.value.trim();
        if (coords) {
            const [lat, lon] = coords.split(',').map(coord => parseFloat(coord.trim()));
            if (!isNaN(lat) && !isNaN(lon)) {
                getWeatherByCoords(lat, lon);
            } else {
                showError('Пожалуйста, введите корректные координаты в формате: широта,долгота');
            }
        } else {
            showError('Пожалуйста, введите координаты');
        }
    });
}


async function getWeatherByCoords(lat, lon) {
    showLoading();
    hideError();
    hideWeatherCard();

    try {
       
        const url = `https://api.weatherbit.io/v2.0/current?lat=${lat}&lon=${lon}&key=${API_KEY}&lang=ru`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            displayWeather(data.data[0]);
        } else {
            throw new Error('Данные о погоде не найдены');
        }
    } catch (error) {
        console.error('Ошибка при получении данных о погоде:', error);
        showError('Не удалось получить данные о погоде. Проверьте координаты и попробуйте снова.');
    } finally {
        hideLoading();
    }
}

function displayWeather(weatherData) {
    
    cityName.textContent = weatherData.city_name;
    temperature.textContent = `${Math.round(weatherData.temp)}°C`;
    weatherDescription.textContent = weatherData.weather.description;
    setWeatherIcon(weatherData.weather.code);
    setWeatherStyle(weatherData.weather.code);
    showWeatherCard();
}


function setWeatherIcon(weatherCode) {
    let icon = '⛅'; 
    if (weatherCode >= 200 && weatherCode < 300) {
        icon = '⛈️'; 
    } else if (weatherCode >= 300 && weatherCode < 400) {
        icon = '🌧️'; 
    } else if (weatherCode >= 500 && weatherCode < 600) {
        icon = '🌧️'; 
    } else if (weatherCode >= 600 && weatherCode < 700) {
        icon = '❄️'; 
    } else if (weatherCode >= 700 && weatherCode < 800) {
        icon = '🌫️'; 
    } else if (weatherCode === 800) {
        icon = '☀️'; 
    } else if (weatherCode > 800 && weatherCode < 900) {
        icon = '☁️'; 
    }
    weatherIcon.textContent = icon;
}


function setWeatherStyle(weatherCode) {

    document.body.classList.remove('sunny', 'cloudy', 'rainy', 'snowy', 'foggy');
    
 
    document.querySelectorAll('.cloud, .rain-drop, .snowflake, .fog').forEach(el => el.remove());
    

    if (weatherCode === 800) {

        document.body.classList.add('sunny');
    } else if (weatherCode > 800 && weatherCode < 900) {
        document.body.classList.add('cloudy');
        createClouds();
    } else if ((weatherCode >= 200 && weatherCode < 300) || 
              (weatherCode >= 300 && weatherCode < 600)) {
        document.body.classList.add('rainy');
        createRain();
    } else if (weatherCode >= 600 && weatherCode < 700) {
        document.body.classList.add('snowy');
        createSnow();
    } else if (weatherCode >= 700 && weatherCode < 800) {
        document.body.classList.add('foggy');
        createFog();
    }
}


// Сделать анимации


function showLoading() {
    loading.classList.remove('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showWeatherCard() {
    weatherCard.classList.remove('hidden');
}

function hideWeatherCard() {
    weatherCard.classList.add('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

function hideError() {
    errorMessage.style.display = 'none';
}


document.addEventListener('DOMContentLoaded', init);