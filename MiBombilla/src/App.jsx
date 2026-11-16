import { useState } from 'react'
import './App.css'
import { Bombilla } from './components/Bombilla/Bombilla'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <Bombilla/>
    </main>
  )

}

export default App
