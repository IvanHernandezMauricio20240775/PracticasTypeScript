
const characterNames = ['Ivan', 'rocio', 'Lupe'];

const [pIvan, pRocio, pLupe] = characterNames; //Unicamente se crean variables que obtienen el valor segun la posicion del array
console.log(pIvan, pRocio, pLupe);

const [, , lupe] = characterNames
console.log({lupe})
