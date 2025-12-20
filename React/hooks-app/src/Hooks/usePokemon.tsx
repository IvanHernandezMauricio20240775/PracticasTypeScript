import { useEffect, useState } from "react"

interface PokemonProps{
    id: number
}

interface Pokemon{
    id:number,
    name: string,
    imageUrl: string
}

export const usePokemon = ({id}:PokemonProps) => {


 const [pokemon, setpokemon] = useState<Pokemon | null>(null)
 const [isLoading, setisLoading] = useState(true)

 const getPokemonById = async(id:number) => {

    setisLoading(true)

   
    const response = await fetch (`https://pokeapi.co/api/v2/pokemon/${id}`)
    const data = await response.json();

    setpokemon({
        id: id,
        name: data.name,
        imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
    });

   
    setisLoading(false)

 }

 useEffect(() =>{
    getPokemonById(id)

 }, [id])
  return {

    //Valores
    pokemon,
    isLoading,

    formattedID: id.toString().padStart(4, '0')
  }
}
