import React, { useState, useEffect } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import axios from 'axios';
import PokemonCard from './PokemonCard';

export default function PokemonList() {
  const [limit, setLimit] = useState(20);
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);

  const loadPokemons = async () => {
    const res = await axios.get(
      `http://localhost:8080/api/pokemon?limit=${limit}`
    );
    setPokemons(res.data);
  };

  const fetchMore = async () => {
    const newLimit = limit + 20;
    const res = await axios.get(
      `http://localhost:8080/api/pokemon?limit=${newLimit}`
    );
    setPokemons(res.data);
    setLimit(newLimit);
  };

  return (
    <InfiniteScroll
      dataLength={pokemons.length}
      next={fetchMore}
      hasMore={true}
      loader={<h4 className="text-center">Loading...</h4>}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {pokemons.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>
    </InfiniteScroll>
  );
}
