
function greet( name: string ):string{ //Al colocar el :string le obligamos a la funcion retornar un string 
    return "123" //Unicamente se puede retornar una cadena de texto
}

//Otra funcion pero en flecha
const greet2 =(name: string):string =>{ //no cambia lo que dice el objeto this
    return ` Hola ${name} ` 
}

function getUser(){
    return{
        uid: '12345',
        username: 'Rexgamer'
    }
}

const user = getUser();
console.log(user);

//Funcion en flecha y que solamente retorne un objeto osea un JSON
const getUser2 = ():object =>{
    return{
        uid: '6789',
        username: 'Rexi'
    }
};
const user2 = getUser2();
console.log(user2)


const message = greet('Ivan');
const message2 = greet2('Eliseo');
console.log(message)
console.log(message2)