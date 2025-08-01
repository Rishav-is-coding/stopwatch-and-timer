import React, { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetStopwatch, startStopwatch, stopStopwatch , tickStopwatch } from '../features/stopwatchSlice'


//formating the time
const formatTime = (time) => {
    const minutes = Math.floor(time/60000).toString()
    const seconds = Math.floor((time%60000)/1000).toString()
    const milliseconds = (time%1000).toString()

    return `${minutes} : ${seconds} : ${milliseconds}`
}

function Stopwatch() {
    const {isRunning , time} = useSelector((state) => state.stopwatch)
    const dispatch = useDispatch()
    const timerRef = useRef(null)

    const handleStartStop = () => {
        isRunning ? dispatch(stopStopwatch()) : dispatch(startStopwatch())
    }

    useEffect(() => {
        if(isRunning) {
            timerRef.current = setInterval(() => {
                dispatch(tickStopwatch())
            }, 10);
        }else {
            clearInterval(timerRef.current)
        }
        return () => clearInterval(timerRef)
    } , [isRunning, dispatch])
  return (
    <div>
      {formatTime(time)}
      <div style={{marginTop : "20px"}}>
        <button onClick={handleStartStop}>{isRunning ? "stop" : "start"}</button>
        <button onClick={() => dispatch(resetStopwatch())}>reset</button>
      </div>
    </div>
  )
}

export default Stopwatch
