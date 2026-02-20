import React from 'react';
import { Droplets, Wind, Eye, Sun, Thermometer, Cloud } from 'lucide-react';
import GlassContainer from './GlassContainer';

const WeatherStats = ({ current }) => {
    if (!current) return null;

    const stats = [
        { label: 'Humidity', value: `${current.humidity}%`, icon: Droplets, color: '#38bdf8' },
        { label: 'Wind Speed', value: `${current.wind_speed} km/h`, icon: Wind, color: '#818cf8' },
        { label: 'Visibility', value: `${current.visibility} km`, icon: Eye, color: '#fb923c' },
        { label: 'UV Index', value: current.uv_index, icon: Sun, color: '#facc15' },
        { label: 'Feels Like', value: `${current.feelslike}°`, icon: Thermometer, color: '#f87171' },
        { label: 'Cloud Cover', value: `${current.cloudcover}%`, icon: Cloud, color: '#94a3b8' },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
                <GlassContainer key={index} className="flex flex-col items-center justify-center gap-2 text-center py-6">
                    <stat.icon size={24} style={{ color: stat.color }} />
                    <span className="text-text-secondary text-sm font-medium">{stat.label}</span>
                    <span className="text-xl font-bold">{stat.value}</span>
                </GlassContainer>
            ))}
        </div>
    );
};

export default WeatherStats;
