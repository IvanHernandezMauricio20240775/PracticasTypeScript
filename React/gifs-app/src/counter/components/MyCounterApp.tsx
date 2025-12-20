
import { useCounter } from '../hooks/useCounter'

export const MyCounterApp = () => {

  //Desestructuramos los valores y metodos del Hook useCounter()
  const {counter, handleAdd, handelSubstact, handleResset} = useCounter();

  return (

    <div style={{display : 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <h1>counter: {counter}</h1>

        <div>
            <button onClick={handleAdd}>+1</button>
            <button onClick={handelSubstact}>-1</button>
            <button onClick={handleResset}>Resset</button>
        </div>
    </div>
  )
}
