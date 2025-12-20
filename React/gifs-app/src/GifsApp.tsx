
import { CustomHeader } from './shared/components/CustomHeader'
import { CustomSearchGif } from './shared/components/CustomSearchGift'
import { CustomPreviousSearches } from './shared/components/CustomPreviousSearches'
import { CustomGifList } from './shared/components/CustomGifList'

import { useSearchGif } from './shared/hooks/useSearchGif'
export const GifsApp = () => {
 
  const {previousTerms, gifs, handleSearch, handleTermClick} = useSearchGif();

  return (
    <>
    {/* HEADER */}
    <CustomHeader title="Buscador de Gifs Gratuito" description='Encuentra cualquier Gif de tu gusto '/>

    {/*SEARCH THE GIFS*/}
    {/*SEARCH GIFT COMPONENT */}
    <CustomSearchGif placeholder='Buscar' onSearch={handleSearch}/>

    {/*PREVIOUS-SEARCH*/}
    {/*PREVIOUSSEARHCES*/}
    <CustomPreviousSearches searches={previousTerms} onlabelClicked={handleTermClick}/>

    {/*GiFS*/}
    {/*GifsList */}
    <CustomGifList gifs={gifs}/>
    </>
  )
}
