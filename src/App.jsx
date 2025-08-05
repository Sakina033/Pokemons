import React, { useEffect, useState } from 'react'
import './App.css'
import PokemonCard from './components/PokemonCard';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon/')
    .then(response => response.json())
    .then((data) => {
      setPokemons(data.results);
      setLoading(false);
    })
    .catch(error => {
      console.error('Ошибка', error);
      setLoading(false);
    })
  }, [])
  

  return (
    <>
    <h1 className="title">Pokemon List</h1>
    <div className='pokemonList'>
      {loading ? (
        <p>Loading Pokémons...</p>
      ) : (
        pokemons.map((pokemon, index) => (
        <PokemonCard 
        key={index}
        name={pokemon.name}
        image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}/>
      )))}
    </div>
    </>
  )
}

export default App;