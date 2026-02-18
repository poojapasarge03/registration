export default function IndianCities({ onCitySelect }) {
  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
    'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
    'Chandigarh', 'Bhopal', 'Thiruvananthapuram', 'Patna', 'Guwahati',
    'Bhubaneswar', 'Ranchi', 'Shimla', 'Gangtok', 'Panaji'
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
      <h3 className="text-white font-semibold mb-3 text-center">Quick Select - Indian Cities</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {cities.map(city => (
          <button
            key={city}
            onClick={() => onCitySelect(city)}
            className="px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white text-sm transition-all"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
