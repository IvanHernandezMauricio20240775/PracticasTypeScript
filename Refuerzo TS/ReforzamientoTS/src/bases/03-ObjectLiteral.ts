
const persona ={
    fistName: "Ivan",
    lastName: "Hernandez",
    age: 17,
    sex: "M",
    address:{
        postalCode: "1011",
        city: "Apopa"
    }
}

const ivan = {...persona}; //operador spread eso es el ... el cual permite tomar todo
ivan.fistName = "Eliseo"
ivan.lastName = "Mauricio"
ivan.age = 18
ivan.sex = "F"

const Eliseo = structuredClone(persona) //la funcion structuredClone clona a profundidad el objeto

const message = `La persona es: 
${ivan.fistName} ${ivan.lastName} y su edad es: ${ivan.age} y su ciudad es
${ivan.address.city}
`
console.log (persona)
console.log(ivan)
console.log(Eliseo)
console.log(message)
