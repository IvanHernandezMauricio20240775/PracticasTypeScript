const person ={
    name: 'Tony',
    age: 30,
    key: 'Iroman'
}

//Forma tradicional creando constante
//const name = person.name;
//const age = person.age
//const key = person.key

//Forma de desestructuracion
const {name:ironmanName, age:ageIronman, key } = person;
console.log({ironmanName, ageIronman, key})

interface hero{
    name: string,
    age:  number,
    key: string,
    rank?: string | undefined
}

const useContext = ({name, age, key, rank = 'sin rango'} : hero) =>{

    return{
        keyName: key,
        user:{
            name,
            age,
        },
        rank: rank
    
    }
}

const context = useContext(person);
console.log(context)

const ageUser = context.user.age;
console.log()


const {keyName, user:{name, age},rank} = useContext(person);
console.log({
    rank: rank,
    keyName: key,
    user:{
        name,
        age
    }
})
