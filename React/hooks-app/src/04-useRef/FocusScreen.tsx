import { useRef } from "react"



export const FocusScreen = () => {

  const inputRef = useRef<HTMLInputElement>(null)

  const handelClick = () => {
    inputRef.current?.focus()
  }

  return (
    <div className="bg-gradient flex-col gap-4">
        <h1 className="text-2xl font-thin text-white">Focus Screen</h1>

        <input ref={inputRef} type="text" className="bg-white text-black px-4 py-2 rounded-md" autoFocus/>

        <button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer" onClick={handelClick}>set focus</button>

    </div>
  )
}
