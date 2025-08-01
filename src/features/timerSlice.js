import {createSlice} from '@reduxjs/toolkit'


const initialState = {
    isRunning : false,
    time : {h : 0 , m :0, s : 0},
    timeLeft : 300
}

export const timerSlice = createSlice({
    name : "timer",
    initialState,
    reducers : {
        startPauseTimer : (state, action) => {
            state.isRunning = !state.isRunning
        },
        resetTimer : (state, action) => initialState,
        setTimerDuration : (state, action) => {
            const {h , m , s} = action.payload
            state.time = {h , m , s};
            state.timeLeft = (h*3600) + (m*60) + s
        },
        tickTimer : (state, action) => {
            if(state.timeLeft > 0) {
                state.timeLeft -= 1
            }
            if(state.timeLeft <= 0) state.isRunning = false
        }

    }
})

export const {startPauseTimer , resetTimer , setTimerDuration , tickTimer} = timerSlice.actions

export default timerSlice.reducer