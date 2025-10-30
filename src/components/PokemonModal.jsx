export default function PokemonModal({ pokemon, onClose }) {
  if (!pokemon) return null;
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center w-64 hover:scale-105 transition-transform">
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
      >
        ✖
      </button>
      {/* Name */}
      <h2 className="text-2xl font-bold capitalize mb-2">{pokemon.name}</h2>

      {/* Images */}
      <div className="flex space-x-4 justify-center mb-3">
        <img
          src={pokemon.frontImage}
          alt={`${pokemon.name} front`}
          className="w-20 h-20 object-contain"
        />
        <img
          src={pokemon.backImage}
          alt={`${pokemon.name} back`}
          className="w-20 h-20 object-contain"
        />
      </div>

      {/* Types */}
      <div className="mb-2">
        <h3 className="font-semibold text-gray-600 text-sm">Type(s)</h3>
        <div className="flex justify-center gap-2 mt-1">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded capitalize"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Region */}
      <div className="mb-2">
        <h3 className="font-semibold text-gray-600 text-sm">Region</h3>
        <p className="text-gray-800">{pokemon.region}</p>
      </div>

      {/* Weaknesses */}
      <div>
        <h3 className="font-semibold text-gray-600 text-sm">Weaknesses</h3>
        <div className="flex flex-wrap justify-center gap-2 mt-1">
          {pokemon.weaknesses.map((w) => (
            <span
              key={w}
              className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded capitalize"
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
