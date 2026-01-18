import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import type { CityWeather } from '../../types/weather';
import { WeatherIcon } from '../Common/WeatherIcon';
import { Star } from 'lucide-react';
import { useFavorites } from '../../hooks/useFavorites';
import { TemperatureChart, WindChart, PrecipitationChart } from '../Charts';
import {
  formatTemperature,
  formatWindSpeed,
  formatHumidity,
  formatPressure,
  formatUVIndex,
  formatWeatherDescription,
  formatDay,
  getWindDirection,
} from '../../utils/formatters';

interface DetailedViewProps {
  cityWeather: CityWeather;
  onBack: () => void;
}

export const DetailedView: React.FC<DetailedViewProps> = ({ cityWeather, onBack }) => {
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);
  const { name, country, state, weather } = cityWeather;
  const { isFavoriteById, toggleFavoriteCity } = useFavorites();
  const isFav = isFavoriteById(cityWeather.id);


  if (!weather) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>No weather data available</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          style={{
            marginTop: '1rem',
            padding: '0.75rem 1.5rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          Go Back
        </motion.button>
      </div>
    );
  }

  const { current, hourly, daily } = weather;
  const weatherCode = current.weather[0]?.icon || '01d';
  const description = current.weather[0]?.description || 'Unknown';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ paddingBottom: '2rem' }}
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onBack}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '2rem',
          padding: '0.75rem 1.5rem',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-primary)',
          borderRadius: 'var(--radius-md)',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          fontSize: 'var(--text-sm)',
        }}
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </motion.button>

      <div style={{ marginBottom: '2rem' }}>
<div
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '0.5rem',
  }}
>
  <MapPin size={20} color="var(--accent-gold)" />

  <h1
    style={{
      fontSize: 'var(--text-2xl)',
      fontWeight: 700,
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-display)',
    }}
  >
    {name}
  </h1>

  {/* ⭐ FAVORITE BUTTON */}
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    onClick={() =>
      toggleFavoriteCity({
        id: cityWeather.id,
        name: cityWeather.name,
        country: cityWeather.country,
        state: cityWeather.state,
        lat: cityWeather.lat,
        lon: cityWeather.lon,
        isFavorite: true,
      })
    }
    style={{
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      marginLeft: '0.25rem',
    }}
  >
    <Star
      size={22}
      fill={isFav ? 'var(--accent-gold)' : 'transparent'}
      stroke="var(--accent-gold)"
    />
  </motion.button>
</div>

        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-sans)', marginLeft: '1.75rem' }}>
          {state ? `${state}, ${country}` : country}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--gradient-card)',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem',
            border: '1px solid var(--border-primary)',
            textAlign: 'center',
          }}
        >
          <WeatherIcon code={weatherCode} size={80} animated />
          <p style={{ fontSize: 'var(--text-4xl)', fontWeight: 300, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', marginTop: '1rem', lineHeight: 1 }}>
            {formatTemperature(current.temp, temperatureUnit, false)}
          </p>
          <p style={{ fontSize: 'var(--text-lg)', color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', textTransform: 'capitalize', marginTop: '0.5rem' }}>
            {formatWeatherDescription(description)}
          </p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-sans)', marginTop: '0.5rem' }}>
            Feels like {formatTemperature(current.feels_like, temperatureUnit)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.5rem',
            border: '1px solid var(--border-primary)',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
          }}
        >
          <div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Humidity</p>
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>{formatHumidity(current.humidity)}</p>
          </div>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Wind Speed</p>
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>{formatWindSpeed(current.wind_speed, temperatureUnit)}</p>
          </div>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Wind Direction</p>
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>{getWindDirection(current.wind_deg)}</p>
          </div>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Pressure</p>
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>{formatPressure(current.pressure)}</p>
          </div>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>UV Index</p>
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>{formatUVIndex(current.uvi).value}</p>
          </div>
          <div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Visibility</p>
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>{(current.visibility / 1000).toFixed(1)} km</p>
          </div>
        </motion.div>
      </div>

      {hourly && hourly.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <TemperatureChart data={hourly} />
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {hourly && hourly.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <WindChart data={hourly} />
          </motion.div>
        )}
        {hourly && hourly.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <PrecipitationChart data={hourly} />
          </motion.div>
        )}
      </div>

      {daily && daily.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.5rem',
            border: '1px solid var(--border-primary)',
          }}
        >
          <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
            7-Day Forecast
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {daily.slice(0, 7).map((day, index) => {
              const dayCode = day.weather[0]?.icon || '01d';
              const dayDescription = day.weather[0]?.description || 'Unknown';
              return (
                <div
                  key={day.dt}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    background: index % 2 === 0 ? 'rgba(0, 0, 0, 0.2)' : 'transparent',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', width: '80px', fontFamily: 'var(--font-sans)' }}>
                      {formatDay(day.dt)}
                    </p>
                    <WeatherIcon code={dayCode} size={32} />
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', flex: 1, textTransform: 'capitalize', fontFamily: 'var(--font-sans)' }}>
                      {formatWeatherDescription(dayDescription)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>
                      {formatTemperature(day.temp.min, temperatureUnit, false)}
                    </p>
                    <div style={{ width: '60px', height: '4px', background: 'rgba(255, 255, 255, 0.2)', borderRadius: '2px', position: 'relative' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: '0%',
                          right: '0%',
                          height: '100%',
                          background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-gold))',
                          borderRadius: '2px',
                        }}
                      />
                    </div>
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
                      {formatTemperature(day.temp.max, temperatureUnit, false)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default DetailedView;
