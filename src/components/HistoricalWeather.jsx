import React, { useState } from 'react';
import { History, Calendar, Search } from 'lucide-react';
import GlassContainer from './GlassContainer';
import { format, subDays } from 'date-fns';

const HistoricalWeather = ({ onFetchHistory }) => {
    const [date, setDate] = useState(format(subDays(new Date(), 1), 'yyyy-MM-dd'));
    const [loading, setLoading] = useState(false);
    const [historyData, setHistoryData] = useState(null);

    const handleFetch = async () => {
        setLoading(true);
        try {
            const data = await onFetchHistory(date);
            setHistoryData(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-12">
            <div className="flex items-center gap-2 mb-6">
                <History className="text-accent" size={24} />
                <h3 className="text-xl font-bold">Weather History</h3>
            </div>

            <GlassContainer className="mb-6">
                <div className="flex flex-col md:flex-row items-end gap-4">
                    <div className="flex-1 w-full">
                        <label className="block text-text-secondary text-sm font-medium mb-2">Select Date</label>
                        <div className="relative">
                            <input
                                type="date"
                                value={date}
                                max={format(subDays(new Date(), 1), 'yyyy-MM-dd')}
                                onChange={(e) => setDate(e.target.value)}
                                className="glass-input w-full pl-12"
                            />
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                        </div>
                    </div>
                    <button
                        onClick={handleFetch}
                        disabled={loading}
                        className="glass-button w-full md:w-auto flex items-center justify-center gap-2"
                    >
                        {loading ? 'Fetching...' : <><Search size={18} /> Get History</>}
                    </button>
                </div>
            </GlassContainer>

            {historyData && historyData.historical && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in duration-500">
                    {Object.entries(historyData.historical).map(([dateStr, details]) => (
                        <GlassContainer key={dateStr} className="flex flex-col items-center text-center gap-3 border-accent/20">
                            <span className="text-accent font-bold">{dateStr}</span>
                            <img src={details.hourly?.[0]?.weather_icons?.[0]} alt="" className="w-12 h-12" />
                            <div className="text-2xl font-bold">{details.avgtemp}°</div>
                            <span className="text-text-secondary text-sm">{details.hourly?.[0]?.weather_descriptions?.[0]}</span>
                        </GlassContainer>
                    ))}
                </div>
            )}
        </div>
    );
};

export default HistoricalWeather;
