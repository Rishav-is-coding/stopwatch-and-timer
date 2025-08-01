import { configureStore } from "@reduxjs/toolkit";
import stopwatchReducer from '../features/stopwatchSlice.js'
import timerReducer from '../features/timerSlice.js'

export const store = configureStore({
    reducer : {
        stopwatch : stopwatchReducer,
        timer : timerReducer
    }
})