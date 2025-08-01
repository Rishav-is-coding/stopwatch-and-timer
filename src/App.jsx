import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Stopwatch from './components/Stopwatch.jsx'
import Timer from './components/Timer.jsx'

function App() {
  const [timer, setTimer] = useState(true)

  return (
    <>
      <h1>stopwatch-timer</h1>
      {timer ? <Timer/> : <Stopwatch/>}
      <br />
      <br />
      <button onClick={() => setTimer(!timer)}>{timer ? "stopwatch" : "timer"}</button>
    </>
  )
}

export default App
