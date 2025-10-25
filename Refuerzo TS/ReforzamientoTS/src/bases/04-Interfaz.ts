
interface person {
    firstName: string;
    lastName: string;
    age: number,
    sex: string,
    address ?: Adress //el ? es para hacerlo opcional ya que puede o no venir pero no es requerido
} //la interfaz es para definir que tipo de dato deben de tener los campos

//Otra interfaz que igual define que tipo de datos llevaran los campos solo que lo separamos haciendolo asi de forma mas escalable
interface Adress {
        postalCode: number,
        city: string
}

const iroman: person ={
    firstName: "Tony",
    lastName: "Stark",
    age: 45,
    sex: "M",
} //No da error ya que el Addres es Opccional

const spiderman : person = {
    firstName: "Spider",
    lastName: "Man",
    age: 12,
    sex: "F",
    address: {
        postalCode: 111,
        city: "Soyapango"
    }
}
console.log(iroman);
console.log(spiderman)
