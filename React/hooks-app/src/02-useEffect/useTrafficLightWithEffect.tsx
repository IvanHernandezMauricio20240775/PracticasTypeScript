import { useEffect, useState } from 'react'

export const UseTrafficLightWithEffect = () => {

 const [light, setlight] = useState<TrafficLightColors>("yellow")
 const [indication, setindication] = useState('')
 const [countDown, setcountDown] = useState(5)

 type TrafficLightColors = keyof typeof colors //lo mismo que la version de arriba solo qyue hoy se basa en el key del objetos colors osea red , yellow, green


const colors = {
        red:    "bg-red-500 animate-pulse",
        yellow: "bg-yellow-500 animate-pulse",
        green:  "bg-green-500 animate-pulse"
}

//CountDownEffect
useEffect(() => {
  console.log({countDown});

  if(countDown === 0) return;

   const intervalID = setInterval(() => {
    setcountDown(prev => prev - 1)
  }, 1000)

  return () => {
    console.log('CleanUp Effect')
    clearInterval(intervalID)
  }
 

}, [countDown])

//ChangeLigthEffect
useEffect(() => {
    if(countDown == 0){
        setcountDown(6);
        if(light === 'red'){
            setlight('green')
            setindication('Adelante')
            return;
        }
        if(light === 'yellow'){
            setindication('Alto')
            setlight('red')
            return
        }
        if(light === 'green'){
            setcountDown(3);
            setindication('Reduzca su velocidad')
            setlight('yellow')
            return
        }
        
    }
},[countDown])


  return (
    <div className="min-h-screen bg-gradient from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      <div className="flex flex-col items-center space-y-8">

        <h1 className='text-white text-3xl font-thin'>Semaforo con useEffect</h1>
        <h2 className='text-white text-xl'>COUNTDOWN: {countDown}</h2>
        <h2 className='text-white text-xl'>Indicacion: {indication}</h2>

        <div className='w-64 bg-gray-700 roundend-full h-2'>
            <div className='bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-lienar' style={{width: `${(countDown/6) * 100}%`}}>
                
            </div>
        </div>

        <div className={`w-32 h-32 ${ light === 'red' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
        <div className={`w-32 h-32 ${ light === 'yellow' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
        <div className={`w-32 h-32 ${ light === 'green' ? colors[light] : 'bg-gray-500'} rounded-full`}></div>
      
      </div>
    </div>
  )
}
