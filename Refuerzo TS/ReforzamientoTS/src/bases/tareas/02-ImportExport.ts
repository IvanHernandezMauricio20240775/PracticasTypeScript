
import { heroes,type hero, type Owner2} from "../../data/heroes.data";

export const getHeroesByOwner = (owner:Owner2):hero[] => {
    //filtramos todos los heroes cuyo owner es el que estamos recibiendo como argumento
    const herobyOwner = heroes.filter((hero) => hero.owner === owner) 
    //Retornamos todos los owners Filtrados
    return herobyOwner;
}