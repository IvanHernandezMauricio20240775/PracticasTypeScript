import { useEffect, useState } from "react"


export const useTrafficLight = () => {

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


  return ({
    
    //Retorno de valores
    light,
    countDown,
    colors,
    indication,

    //Calculos
    porcentage: (countDown/6) * 100,
    greenLight: light === 'green' ? colors.green : 'bg-gray-500',
    yellowLight: light === 'yellow' ? colors.yellow : 'bg-gray-500',
    redLight: light === 'red' ? colors.red : 'bg-gray-500'
    //Metodos
  })
}
