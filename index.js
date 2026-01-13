const https = require('https');

// Get city from command line arguments
const city = process.argv[2];

if (!city) {
  console.error('Please provide a city name as an argument.');
  process.exit(1);
}

// Function to fetch weather data
function fetchWeather(city) {
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const weatherData = JSON.parse(data);
          resolve(weatherData);
        } catch (error) {
          reject(new Error('Failed to parse JSON response'));
        }
      });
    }).on('error', (error) => {
      reject(error);
    });
  });
}

// Main function
async function main() {
  try {
    const weatherData = await fetchWeather(city);

    if (weatherData.current_condition && weatherData.current_condition.length > 0) {
      const condition = weatherData.current_condition[0];
      const temp = condition.temp_C;
      const desc = condition.weatherDesc[0].value;

      console.log(`Weather in ${city}: ${temp}°C, ${desc}`);
    } else {
      console.error('Weather data not available for this city.');
    }
  } catch (error) {
    console.error('Error fetching weather:', error.message);
  }
}

main();