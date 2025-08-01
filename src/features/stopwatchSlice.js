import {createSlice} from '@reduxjs/toolkit'
import { tickTimer } from './timerSlice'

const initialState = {
    isRunning : false,
    time : 0
}

export const stopwatchSlice = createSlice({
    name : "stopwatch",
    initialState,
    reducers : {
        startStopwatch : (state, action) => {
            state.isRunning = true
            setInterval(state.time += 10, 10)
        },
        stopStopwatch :(state, action) => {
            state.isRunning = false
            clearInterval()
        },
        resetStopwatch : (state, action) => initialState,
        tickStopwatch : (state, action) => {
            state.time += 10
        }

    }
})

export const {startStopwatch , stopStopwatch , resetStopwatch , tickStopwatch} = stopwatchSlice.actions

export default stopwatchSlice.reducer