import { useState } from 'react'


export const useCounter = ( initialValue:number = 10) => {
  const [counter, setcounter] = useState(initialValue)
  
    const handleAdd = () =>{
      setcounter(counter + 1)
    }   
  
    const handelSubstact = () =>{
      setcounter(prevState => prevState - 1)
    }
  
    const handleResset = () => {
      setcounter(0)
    }
  
    return {
        //Valores
        counter,

        //Metodos a retornar
        handleAdd,
        handelSubstact,
        handleResset
    }
}
