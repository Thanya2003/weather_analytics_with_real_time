import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import type { HourlyWeather } from '../../types/weather';
import { formatHour, formatTemperature } from '../../utils/formatters';

interface TemperatureChartProps {
  data: HourlyWeather[];
  title?: string;
}

export const TemperatureChart: React.FC<TemperatureChartProps> = ({ data, title = 'Temperature Trend' }) => {
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);

  const chartData = data.slice(0, 24).map((hour) => ({
    time: formatHour(hour.dt),
    temp: Math.round(hour.temp),
    feelsLike: Math.round(hour.feels_like),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', boxShadow: 'var(--shadow-lg)' }}>
          <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ fontSize: 'var(--text-sm)', color: entry.color, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: entry.color }} />
              {entry.name}: {formatTemperature(entry.value, temperatureUnit)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', border: '1px solid var(--border-primary)' }}>
      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>{title}</h3>
      <div style={{ height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f4b942" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f4b942" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="feelsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(107, 155, 212, 0.1)" />
            <XAxis dataKey="time" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} tickFormatter={(v) => `${v}°`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '1rem' }} formatter={(value) => <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{value}</span>} />
            <Area type="monotone" dataKey="temp" name="Temperature" stroke="#f4b942" strokeWidth={2} fill="url(#tempGradient)" />
            <Area type="monotone" dataKey="feelsLike" name="Feels Like" stroke="#f97316" strokeWidth={2} fill="url(#feelsGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TemperatureChart;