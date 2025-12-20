import {  useEffect, useState, type KeyboardEvent } from 'react'

interface CustomInput{
    placeholder?: string

    //Evento que no devuelve nada
    onSearch?: (query:string) => void;
}

export const CustomSearchGif = ({placeholder, onSearch}:CustomInput, ) => {

  //manejamos estados
  const [query, setQuery] = useState("")

  useEffect(()=>{
   const timeOut =  setTimeout(() =>{
        onSearch?.(query)
    },900)
   // onSearch?.(query);

    return () =>{
        clearTimeout(timeOut);
    }
    
  }, [query, onSearch])

  const handleSearch = () => {
    onSearch?.(query);
    setQuery('');
  }

  //Evento de buscar al presionar Enter
  const handleKeyDownSearch = (event: KeyboardEvent<HTMLInputElement>) => {
    if(event.key === 'Enter'){
        handleSearch();
    }}

  return (
   <div className="search-container">
        <input type="text" placeholder={placeholder} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={handleKeyDownSearch}/>
        <button onClick={handleSearch}>Buscar</button>
    </div>
  )
}
