import { type FC } from 'react'

interface previusProps{
    searches: string[]

    onlabelClicked?: (term: string) => void;
}

export const CustomPreviousSearches:FC<previusProps> = ({searches, onlabelClicked}) => {
  return (
   <div className="previous-searches">
           <h2>Busquedas previas</h2>
           <ul className="previous-searches-list">
               {
                 searches.map((term) =>(
                  <li key={term} onClick={ () => onlabelClicked?.(term)}>
                   {term}
                  </li>
                 ))
                }
           </ul>
       </div>
  )
}
