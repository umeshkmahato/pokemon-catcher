import React, { useState } from 'react';
import PokemonModal from './PokemonModal';

export default function PokemonCard({ pokemon }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        className="bg-white p-4 rounded-2xl shadow hover:scale-105 cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="mx-auto w-24 h-24"
        />
        <h3 className="text-center capitalize font-semibold">{pokemon.name}</h3>
      </div>

      {showModal && (
        <PokemonModal pokemon={pokemon} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
