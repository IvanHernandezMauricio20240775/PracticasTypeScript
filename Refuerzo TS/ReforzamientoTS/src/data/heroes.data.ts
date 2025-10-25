export type Owner = 'DC' | 'Marvel';//Valores especificos el type es una regla

export interface hero {
    id:number,
    name: string,
    owner: Owner, //Solamente puede los valores especificos de OWNER
}


export enum Owner2 {
    DC = 'DC',
    Marvel = 'Marvel'
}



export const heroes:hero[] = [
  {
    id: 1,
    name: 'Batman',
    owner: Owner2.DC,
  },
  {
    id: 2,
    name: 'Spiderman',
    owner: Owner2.Marvel,
  },
  {
    id: 3,
    name: 'Superman',
    owner: Owner2.DC,
  },
  {
    id: 4,
    name: 'Flash',
    owner: Owner2.Marvel,
  },
  {
    id: 5,
    name: 'Wolverine',
    owner: Owner2.DC,
  },
  {
    id: 6,
    name: 'Green Lantern',
    owner: Owner2.Marvel,
  }
];

console.log(heroes)