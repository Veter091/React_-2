import { useState, useEffect } from "react";


export default function Timer() {

    const [countTimer, setCountTimer] = useState(0)
    const [stateTimer, setStateTimer] = useState(false)


    useEffect(() => {

        if (stateTimer) {
            const timerId = setInterval(() => {
                setCountTimer(prevCountTimer => prevCountTimer + 1)
            }, 1000)

        return () => {
            clearInterval(timerId)
        }}
 
    }, [stateTimer])




    return (
        <div className="timer">

            <div className="timer__value">
                {countTimer}
            </div>


            <button
            onClick={() => setStateTimer(true)}
            >Start</button>

            <button
            onClick={() => setStateTimer(false)}
            >Stop</button>

        </div>
    )
}