import React from 'react';
import GlassContainer from './GlassContainer';

const CurrentWeather = ({ weather }) => {
    if (!weather || !weather.current) return null;

    const { current, location } = weather;

    return (
        <GlassContainer className="mb-8 overflow-hidden relative">
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-accent/20 rounded-full blur-[80px] -z-10" />

            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h2 className="text-4xl font-bold mb-1">{location.name}</h2>
                    <p className="text-text-secondary text-lg mb-4">{location.region}, {location.country}</p>
                    <div className="flex items-center justify-center md:justify-start gap-4">
                        <span className="text-7xl font-bold tracking-tighter">{current.temperature}°</span>
                        <div className="flex flex-col">
                            <span className="text-xl font-medium text-accent">{current.weather_descriptions[0]}</span>
                            <span className="text-text-secondary">{new Date(location.localtime).toLocaleDateString(undefined, { weekday: 'long', hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="w-32 h-32 relative flex items-center justify-center">
                        <img
                            src={current.weather_icons[0]}
                            alt={current.weather_descriptions[0]}
                            className="w-24 h-24 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                        />
                    </div>
                    <span className="text-text-secondary font-medium">Pressure: {current.pressure} mb</span>
                </div>
            </div>
        </GlassContainer>
    );
};

export default CurrentWeather;
