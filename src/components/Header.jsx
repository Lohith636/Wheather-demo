import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const Header = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-[#0f172a]">
                    <MapPin size={24} />
                </div>
                <h1 className="text-2xl font-bold tracking-tight">WeatherGlass</h1>
            </div>

            <form onSubmit={handleSubmit} className="relative w-full md:w-96">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search city (e.g., London, Mumbai)..."
                    className="glass-input w-full pr-12 focus:ring-2 focus:ring-accent/50"
                />
                <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-text-secondary hover:text-accent transition-colors"
                >
                    <Search size={20} />
                </button>
            </form>
        </header>
    );
};

export default Header;
