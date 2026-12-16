import { useRef } from 'react'

export function Task08_IgnoreRepeatedClick() {

    const textRef = useRef(null)


    const handleClick = () => {

        if (textRef.current === null) {

            textRef.current = true
            console.log("Клик обработан");  
        }
    }


    return (

    <button onClick={handleClick}>Нажми меня</button>
)
}