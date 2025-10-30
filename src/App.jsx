import React from 'react';
import PokemonList from './components/PokemonList';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-4">
        ⚡ Bolttech Pokémon Catchers
      </h1>
      <PokemonList />
    </div>
  );
}
