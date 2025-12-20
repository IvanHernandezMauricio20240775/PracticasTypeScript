import { useCounter } from "../Hooks/useCounter";
import { usePokemon } from "../Hooks/usePokemon";
import { Atom } from "react-loading-indicators";

export const PokemonPage = () => {

  const {counter, increment, decrement} = useCounter() 
  const {pokemon, isLoading, formattedID} = usePokemon({id: counter});

  if(isLoading){
    return(
      <div className="bg-gradient flex flex-col items-center">
       <h1 className="text-2xl font-thin text-white">Pokémon</h1>
       <h3 className="text-xl font-bold text-white">Cargando Pokemon...</h3>
       <Atom color="#f70000" size="medium" text="" textColor="" />
      </div>
    );
  }

  if(!pokemon){
    return (
      <div className="bg-gradient flex flex-col items-center">
       <h1 className="text-2xl font-thin text-white">Pokémon</h1>
       <h3 className="text-xl font-bold text-white">Pokemon No Encontrado</h3>
      </div>
    );
  }

  return (
    <div className="bg-gradient flex flex-col items-center">
      <h1 className="text-2xl font-thin text-white">Pokémon</h1>
      <h3 className="text-xl font-bold text-white">#{formattedID} {pokemon.name}</h3>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${counter}.png`}
        alt=""
      />

      <div className="flex gap-2">
        
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer" onClick={decrement}>
          Anterior
        </button>
        
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer" onClick={increment}>
          Siguiente
        </button>
       
      </div>
    </div>
  );
};