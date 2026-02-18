import { Search } from 'lucide-react';

export default function SearchBar({ city, setCity, onSearch, loading }) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && onSearch()}
        placeholder="Enter city name..."
        disabled={loading}
        className="flex-1 px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50"
      />
      <button
        onClick={onSearch}
        disabled={loading}
        className="px-6 py-3 bg-white/30 backdrop-blur-md border border-white/30 rounded-xl text-white hover:bg-white/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Search size={20} />
      </button>
    </div>
  );
}
