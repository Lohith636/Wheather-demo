const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY;
const BASE_URL = import.meta.env.VITE_WEATHERSTACK_BASE_URL;

export const fetchCurrentWeather = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/current?access_key=${API_KEY}&query=${query}`);
    const data = await response.json();
    if (data.error) throw new Error(data.error.info);
    return data;
  } catch (error) {
    console.error("Error fetching current weather:", error);
    throw error;
  }
};

export const fetchHistoricalWeather = async (query, date) => {
  try {
    const response = await fetch(`${BASE_URL}/historical?access_key=${API_KEY}&query=${query}&historical_date=${date}&hourly=1`);
    const data = await response.json();
    if (data.error) throw new Error(data.error.info);
    return data;
  } catch (error) {
    console.error("Error fetching historical weather:", error);
    throw error;
  }
};

export const fetchForecast = async (query, days = 7) => {
  try {
    const response = await fetch(`${BASE_URL}/forecast?access_key=${API_KEY}&query=${query}&forecast_days=${days}&hourly=1`);
    const data = await response.json();
    if (data.error) throw new Error(data.error.info);
    return data;
  } catch (error) {
    console.error("Error fetching forecast:", error);
    throw error;
  }
};

export const autocompleteLocation = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}/autocomplete?access_key=${API_KEY}&query=${query}`);
    const data = await response.json();
    if (data.error) throw new Error(data.error.info);
    return data;
  } catch (error) {
    console.error("Error fetching autocomplete suggestions:", error);
    throw error;
  }
};
