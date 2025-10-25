const greet2 =(name: string):string =>{ //no cambia lo que dice el objeto this
    return ` Hola ${name} ` 
}

//Forma Simplificada de una funcion flexcha
const greet3 =(name:string):string => ` Hola ${name} ` 
const message = greet3('Eliseo')
console.log(message);

//Como retorna un objeto en 
const getUser = ():object =>({ //para simplificar una funcion que retorna un objeto se deben de colocar entre ()
        uid: '6789',
        username: 'Rexi'
    });

const userReturn = getUser();
console.log(userReturn)


//utilizando interfaz ------------------------------------------------------------------

interface user{
    uid: string,
    username: string
    age?: number //Puede venir "age" en el objeto o no
}

//Funcion simplificada sin el "return"
const getUser2 = ():user =>({ //para simplificar una funcion que retorna un objeto se deben de colocar entre ()
        uid: '6789',
        username: 'Rex'
    });

const userReturn2 = getUser2();
console.log(userReturn2)


//Funcion de flecha con calback ---------------
const myNumber:number[] = [1,2,3,4,5]

myNumber.forEach( function(value){
    console.log(value);
})

//Con funcion de flecha
console.log("Funcion en flecha:")

myNumber.forEach((value) =>{
      console.log(value);
})

myNumber.forEach(console.log)