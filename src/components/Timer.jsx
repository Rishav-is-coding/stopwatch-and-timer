import React, { useEffect, useRef } from 'react'
import {startPauseTimer , resetTimer , setTimerDuration , tickTimer} from '../features/timerSlice.js'
import { useDispatch, useSelector } from 'react-redux'

const formatTime = (time) => {
    const hour = Math.floor(time/3600).toString()
    const minutes = Math.floor((time%3600)/60).toString()
    const seconds = Math.floor((time%60)).toString()

    return `${hour} : ${minutes} : ${seconds}`
}

function Timer() {
    const {isRunning, timeLeft , time} = useSelector((state) => state.timer)
    const dispatch = useDispatch()
    const timeRef = useRef(null)

    useEffect(() => {
        if(isRunning && timeLeft > 0) {
            timeRef.current = setInterval(() => {
                dispatch(tickTimer())
            } , 1000)
        }else if(timeLeft === 0 && isRunning) {
            dispatch(startPauseTimer())
            alert("time is up")
        }
        return () => clearInterval(timeRef.current)
    } ,  [isRunning , dispatch, timeLeft])

    const handleInputChange = (e) => {
        const {name, value} = e.target 
        const newTime = {...time , [name] : parseInt(value) }
        dispatch(setTimerDuration(newTime))
    }

  return (
    <div>
        {isRunning ? (<>{formatTime(timeLeft)}</>) : (
            <>
                <input name="h" value={time.h} placeholder='hour' onChange={handleInputChange}/>
                <input name="m" value={time.m} placeholder='minutes' onChange={handleInputChange}/>
                <input name="s" value={time.s} placeholder='sec' onChange={handleInputChange} />
            </>
        )}
        <br />
        <br />
        <button onClick={() => dispatch(startPauseTimer())}>{isRunning ? 'pause' : 'start'}</button>
        <button onClick={() => dispatch(resetTimer())}>reset</button>
    </div>
  )
}

export default Timer
