import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = 'ib3h3SpWcfjiBtaOejmG2SYLkE9rofp2'


const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`)

//Ocupamos Promesa para el request
/*-------------------------------------------------------------------------------------------

myRequest.then((response) => response.json()).then(
    (data) =>{
     //Obtenemos el valor pero para ello tenemos que ir escalando todas las anidadas
    const imageURL = data.data.images.original.url;
    console.log(imageURL)

    const imgElement = document.createElement('img')
    imgElement.src = imageURL;
    document.body.append(imgElement);
    //response.json().then( data => {
        //console.log(data)
    //})
}).catch((err) =>{
    console.error(err)
})

----------------------------------------------------------------------------------------------*/

//Utilizando Interfaces y Optimizando la misma funcion anteriormente\

//Funcion que crea la imagen 
const CreateImageInsideDOM = (url : string) =>{
    const imgElement = document.createElement('img')
    imgElement.src = url;
    document.body.append(imgElement);
}

//Respuesta de la llamada a la API
myRequest.then((response) => response.json()).then(
  /*Desestructuramos data*/  ({ data }:GiphyRandomResponse) /*Va a ser de tipo GiphyRandomResppnse y va  a seguir el valor de la interfaz */ =>{
     const imgUrl = data.images.original.url;
     CreateImageInsideDOM(imgUrl)
    
}).catch((err) =>{
    console.error(err)
})