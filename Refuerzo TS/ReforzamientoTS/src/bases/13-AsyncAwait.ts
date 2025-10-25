import type { GiphyRandomResponse } from "../data/giphy.response";

const API_KEY = 'ib3h3SpWcfjiBtaOejmG2SYLkE9rofp2'
const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`)

const CreateImageInsideDOM = (url : string) =>{
    const imgElement = document.createElement('img')
    imgElement.src = url;
    document.body.append(imgElement);
}

//Async y Await esperar que una promesa se resuelva para hacer una tarea en especial


const getRandomImgURL = async():Promise<string> =>{
    const request = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);
    const { data }= await (request.json()) as GiphyRandomResponse //Deve devolver un GiphyRandomResponse 
    return data.images.original.url;
}

getRandomImgURL().then(CreateImageInsideDOM);