import { useRef, useState } from 'react'


import {getGifsByQuey} from '../../gifs/actions/get-gifs-by-query.action'
import type { Gif } from '../../gifs/interface/gif.interface'

//const gifsCache:Record<string, Gif[]> = {}

export const useSearchGif = () => {

    const [previousTerms, setPreviousTerms] = useState<string[]>([])
    
    const [gifs, setGifs] = useState<Gif[]>([])
    
    const gifsCache = useRef<Record<string, Gif[]>>({})

    const  handleTermClick = async(term: string) =>{

        if(gifsCache.current[term]){
            setGifs(gifsCache.current[term])
            return;
        }

        const queryTerm = term.toLowerCase().trim();
    
        if(queryTerm.length === 0) return
    
        const gifsTerms = await getGifsByQuey(queryTerm);
        if(gifsTerms){
          setGifs(gifsTerms);
        }
    }
    
    //funcion para ir actualizando las busquedas recientes
    const handleSearch = async(querySearch: string) =>{
    
        //Convertimos la busqueda en  minusculas y omitimos los espacios en blanco
        const query = querySearch.toLowerCase().trim() 
        
        //Validamos que la busqueda no vaya vacia
        if(query.length === 0) return
          
        //validamos que la busqueda no sea repetida
        if(previousTerms.includes(query)) return
    
        //declaramos que el arreglo tendra un maximo de 8 busquedas
        const newTerms = previousTerms.slice(0 , 7)
       
        //guardamos la busqueda dentro del arreglo (unsift lo que hace es colocar el elemento al inicio del arreglo)
        newTerms.unshift(query);
    
        setPreviousTerms(newTerms)
    
        const gifs = await getGifsByQuey(query)
    
        if(gifs){
          setGifs(gifs)
        }

        gifsCache.current[query] = gifs
        
    }

  return {

    //Retorno de valores
    previousTerms,
    gifs,

    //Retorno de funciones
    handleTermClick,
    handleSearch
  }
}
