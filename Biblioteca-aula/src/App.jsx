import { useState } from 'react'
import './App.css'
import { libros } from './datos'
import { Catalogo } from './components/Catalogo/Catalogo'
import { Caja } from './components/Caja/Caja'
import { Buscador } from './components/Buscador/Buscador'
import { ListaLectura } from './components/ListaLectura/ListaLectura'

function App() {

  const [busqueda, setBusqueda] = useState("");

  const librosFiltrados = libros.filter((libro) => libro.titulo.toLocaleLowerCase().includes(busqueda.toLocaleLowerCase()));

  const [lectura, setLectura] = useState([]);

  function handleAnadir(libro) {
    setLectura((e) => [...e, { id: libro.id, titulo: libro.titulo, leido: false }]);
  }

  return (
    <main>
      <Buscador onBuscar={setBusqueda} />
      <h1>Mostrando {librosFiltrados.length} de {libros.length} libros</h1>
      <Caja titulo="Catálogo">
        <Catalogo libros={librosFiltrados} onAñadir={handleAnadir} lectura={lectura}/>
      </Caja>
      <Caja titulo="Mi lista de lectura">
        <ListaLectura lectura={lectura} />
      </Caja>
    </main>
  )
}

export default App
