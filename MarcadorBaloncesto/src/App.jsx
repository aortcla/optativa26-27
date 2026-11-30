import { Cabecera } from './components/Cabecera/Cabecera'
import Pie from './components/Pie/Pie'
import { Marcador } from './components/Marcador/Marcador'
import './App.css'

function App() {

  return (
    <main className='app'>
      <Cabecera/>
      <Marcador/>
      <Pie/>
    </main>
  )
}

export default App
