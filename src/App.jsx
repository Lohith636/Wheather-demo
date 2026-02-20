import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CurrentWeather from './components/CurrentWeather';
import WeatherStats from './components/WeatherStats';
import HistoricalWeather from './components/HistoricalWeather';
import GlassContainer from './components/GlassContainer';
import { fetchCurrentWeather, fetchHistoricalWeather } from './services/weatherService';
import { Loader2, AlertCircle } from 'lucide-react';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastQuery, setLastQuery] = useState('Mumbai');

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    setLastQuery(query);
    try {
      const data = await fetchCurrentWeather(query);
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleFetchHistory = async (date) => {
    return await fetchHistoricalWeather(lastQuery, date);
  };

  // Initial load
  useEffect(() => {
    handleSearch('Mumbai');
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <Header onSearch={handleSearch} />

      {loading && !weather && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="animate-spin text-accent" size={48} />
          <p className="text-xl font-medium text-text-secondary">Fetching latest weather...</p>
        </div>
      )}

      {error && (
        <GlassContainer className="bg-red-500/10 border-red-500/20 mb-8">
          <div className="flex items-center gap-3 text-red-400">
            <AlertCircle size={24} />
            <div>
              <h3 className="font-bold">Error</h3>
              <p>{error}</p>
            </div>
          </div>
        </GlassContainer>
      )}

      {weather && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <CurrentWeather weather={weather} />
          <WeatherStats current={weather.current} />
          <HistoricalWeather onFetchHistory={handleFetchHistory} />
        </div>
      )}

      {!loading && !weather && !error && (
        <div className="text-center py-20">
          <p className="text-text-secondary text-lg">Search for a city to see the magic happen.</p>
        </div>
      )}

      <footer className="mt-20 text-center text-text-secondary text-sm">
        <p>© {new Date().getFullYear()} WeatherGlass. Powered by Weatherstack API.</p>
      </footer>
    </div>
  );
}

export default App;
