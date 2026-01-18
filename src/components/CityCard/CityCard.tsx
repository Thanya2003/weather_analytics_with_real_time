import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Droplets, Wind, Eye } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { WeatherIcon } from '../Common/WeatherIcon';
import { SkeletonCard } from '../Common/LoadingSpinner';
import { ErrorMessage } from '../Common/ErrorBoundary';
import type { CityWeather } from '../../types/weather';
import {
  formatTemperature,
  formatWindSpeed,
  formatHumidity,
  formatWeatherDescription,
  formatRelativeTime,
} from '../../utils/formatters';
import { useFavorites } from '../../hooks/useFavorites';

interface CityCardProps {
  cityWeather: CityWeather;
  onClick: () => void;
  onRetry?: () => void;
  index?: number;
}

export const CityCard: React.FC<CityCardProps> = ({
  cityWeather,
  onClick,
  onRetry,
  index = 0,
}) => {
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);
  const { isFavorite, toggleFavoriteCity } = useFavorites();

  const { name, country, state, lat, lon, weather, isLoading, error, lastUpdated } = cityWeather;
  const isFav = isFavorite(lat, lon);

  if (isLoading && !weather) {
    return <SkeletonCard />;
  }

  if (error && !weather) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem',
          border: '1px solid var(--border-primary)',
        }}
      >
        <div style={{ marginBottom: '1rem' }}>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
            {name}
          </h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-sans)' }}>
            {state ? `${state}, ${country}` : country}
          </p>
        </div>
        <ErrorMessage message={error} onRetry={onRetry} />
      </motion.div>
    );
  }

  if (!weather) {
    return <SkeletonCard />;
  }

  const { current } = weather;
  const weatherCode = current.weather[0]?.icon || '01d';
  const description = current.weather[0]?.description || 'Unknown';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)' }}
      onClick={onClick}
      style={{
        background: 'var(--gradient-card)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem',
        border: '1px solid var(--border-primary)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow var(--transition-normal)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '200px',
          height: '200px',
          background: `radial-gradient(circle, rgba(244, 185, 66, 0.1) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  onClick={(e) => {
    e.stopPropagation();


    toggleFavoriteCity({
      id: cityWeather.id,
      name: cityWeather.name,
      country: cityWeather.country,
      state: cityWeather.state,
      lat: cityWeather.lat,
      lon: cityWeather.lon,
      isFavorite: true,
    });
  }}
  style={{
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'rgba(255, 255, 255, 0.1)',
    border: 'none',
    borderRadius: 'var(--radius-full)',
    padding: '0.5rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  }}
>

        <Star size={18} color={isFav ? 'var(--accent-gold)' : 'var(--text-tertiary)'} fill={isFav ? 'var(--accent-gold)' : 'transparent'} />
      </motion.button>

      <div style={{ marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <MapPin size={14} color="var(--accent-gold)" />
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
            {name}
          </h3>
        </div>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-sans)', marginLeft: '1.375rem' }}>
          {state ? `${state}, ${country}` : country}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <WeatherIcon code={weatherCode} size={56} animated />
          <div>
            <p style={{ fontSize: 'var(--text-4xl)', fontWeight: 300, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>
              {formatTemperature(current.temp, temperatureUnit, false)}
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', textTransform: 'capitalize' }}>
              {formatWeatherDescription(description)}
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', padding: '1rem', background: 'rgba(0, 0, 0, 0.2)', borderRadius: 'var(--radius-lg)', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Droplets size={16} color="var(--accent-blue)" />
          <div>
            <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
              {formatHumidity(current.humidity)}
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-sans)' }}>Humidity</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Wind size={16} color="var(--accent-teal)" />
          <div>
            <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
              {formatWindSpeed(current.wind_speed, temperatureUnit)}
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-sans)' }}>Wind</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Eye size={16} color="var(--accent-purple)" />
          <div>
            <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
              {(current.visibility / 1000).toFixed(1)} km
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', fontFamily: 'var(--font-sans)' }}>Visibility</p>
          </div>
        </div>
      </div>

      {lastUpdated && (
        <p style={{ marginTop: '0.75rem', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', textAlign: 'right' }}>
          Updated {formatRelativeTime(lastUpdated)}
        </p>
      )}

      {isLoading && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(10, 22, 40, 0.5)', borderRadius: 'var(--radius-xl)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            style={{ width: '24px', height: '24px', borderRadius: '50%', border: '3px solid rgba(244, 185, 66, 0.3)', borderTopColor: 'var(--accent-gold)' }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default CityCard;