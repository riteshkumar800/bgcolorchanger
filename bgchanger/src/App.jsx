import { useState } from 'react'
import './App.css'
import Color from './components/Color'

function App() {
  const [clr, setClr] = useState('gray')

  return (
    <div
      className="h-screen w-full flex justify-center items-end pb-10"
      style={{ backgroundColor: clr }}
    >
      <div className="bg-gray-400 h-12 w-300 border-2 rounded-3xl flex justify-evenly items-center p-2">
        <Color colr="red" setClr={setClr} />
        <Color colr="blue" setClr={setClr} />
        <Color colr="green" setClr={setClr} />
        <Color colr="yellow" setClr={setClr} />
        <Color colr="purple" setClr={setClr} />
        <Color colr="orange" setClr={setClr} />
      </div>
    </div>
  )
}

export default App
