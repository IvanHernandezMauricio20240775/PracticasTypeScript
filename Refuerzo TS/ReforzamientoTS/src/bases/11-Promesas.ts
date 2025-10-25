
//lo que esta en el <> es algo conocido como genrico osea lo que retorna en este caso se sabe que devolvera siempre un numero
const myPromise = new Promise<number>((resoleve, reject) =>{

    //CUERPO DE LA PROMESA OSEA LO QUE SE VA A EJECUTAR
    setTimeout(() =>{
        //Objetivo cuando termine los 2 segundos
        //Ejemplo de devolver dinero

        //Promesa cumplida:
        //resoleve(100);

        //Promesa no cumplida
        reject('Mi amigo no cancelo la deuda')
    }, 2000)//En 2 segundos
})

myPromise.then(
(myMonyIsBack) =>{
        console.log(`Tengo mi dinero ${myMonyIsBack}`)
}).catch(reason =>{
        console.warn(reason)
}).finally(()=>{
    console.log("Seguir con mi vida")
})

