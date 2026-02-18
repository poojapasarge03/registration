import { Droplets, Wind, Gauge, Eye, Thermometer, MapPin, Clock } from 'lucide-react';

export default function WeatherCard({ data, unit }) {
  const { location, current } = data;
  
  const getUnitSymbol = () => {
    if (unit === 'f') return '°F';
    if (unit === 's') return 'K';
    return '°C';
  };

  const getWindUnit = () => {
    if (unit === 'f') return 'mph';
    if (unit === 's') return 'm/s';
    return 'km/h';
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <MapPin size={28} />
            {location.name}
          </h2>
          <p className="text-white/70">{location.country}</p>
        </div>
        {current.weather_icons && current.weather_icons[0] && (
          <img src={current.weather_icons[0]} alt="Weather icon" className="w-20 h-20" />
        )}
      </div>

      <div className="text-center mb-6">
        <div className="text-6xl font-bold text-white mb-2">
          {current.temperature}{getUnitSymbol()}
        </div>
        <p className="text-xl text-white/80 capitalize">{current.weather_descriptions?.[0]}</p>
        <p className="text-white/60 flex items-center justify-center gap-2 mt-2">
          <Thermometer size={18} />
          Feels like {current.feelslike}{getUnitSymbol()}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-blue-300 mb-2">
            <Droplets size={20} />
            <span className="text-sm">Humidity</span>
          </div>
          <p className="text-2xl font-semibold text-white">{current.humidity}%</p>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-green-300 mb-2">
            <Wind size={20} />
            <span className="text-sm">Wind Speed</span>
          </div>
          <p className="text-2xl font-semibold text-white">{current.wind_speed} {getWindUnit()}</p>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-purple-300 mb-2">
            <Wind size={20} />
            <span className="text-sm">Wind Direction</span>
          </div>
          <p className="text-2xl font-semibold text-white">{current.wind_dir}</p>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-yellow-300 mb-2">
            <Gauge size={20} />
            <span className="text-sm">Pressure</span>
          </div>
          <p className="text-2xl font-semibold text-white">{current.pressure} mb</p>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-cyan-300 mb-2">
            <Eye size={20} />
            <span className="text-sm">Visibility</span>
          </div>
          <p className="text-2xl font-semibold text-white">{current.visibility} km</p>
        </div>

        <div className="bg-white/10 rounded-xl p-4">
          <div className="flex items-center gap-2 text-orange-300 mb-2">
            <Clock size={20} />
            <span className="text-sm">Local Time</span>
          </div>
          <p className="text-lg font-semibold text-white">{location.localtime?.split(' ')[1]}</p>
        </div>
      </div>

      <div className="mt-4 text-center text-white/60 text-sm">
        UV Index: {current.uv_index} | Last Updated: {current.observation_time}
      </div>
    </div>
  );
}
