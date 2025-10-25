const myArray: number[] = [1,2,3,4] //indicamos que unicamente permitira numeros el array


myArray.push(1)
myArray.push(11)
console.log(myArray)

const myArray2 =[...myArray];

myArray2.push(7)

console.log(myArray, myArray2)
