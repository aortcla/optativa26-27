import { useState } from 'react'
import './App.css'
import { ComponenteHijo } from './components/ComponenteHijo/ComponenteHijo'

function App() {
  const [comentario, setComentario] = useState("Hola desde el componente padre");
  let edad = 30;

  return (
    <main>
      <p>Comentario {comentario}</p>
      <ComponenteHijo nombre="Juan" edad={edad} comentario={comentario} enviarDatos={setComentario}>
        <h2 style={{color:'pink'}}>Titulo del componente Hijo 1</h2>
      </ComponenteHijo>
    </main>
  )
}

export default App
