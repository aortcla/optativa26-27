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

  function handleAlternarLeido(id) {
  setLectura((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, leido: !item.leido } : item
    )
  );
}

function handleEliminar(id) {
  setLectura((prev) => prev.filter((item) => item.id !== id));
}

const librosPorLeer = lectura.filter((item) => !item.leido).length;

  return (
    <main>
      <Buscador onBuscar={setBusqueda} />
      <h1>Mostrando {librosFiltrados.length} de {libros.length} libros</h1>
      <Caja titulo="Catálogo">
        <Catalogo libros={librosFiltrados} onAñadir={handleAnadir} lectura={lectura}/>
      </Caja>
      <Caja titulo="Mi lista de lectura">
        <ListaLectura lectura={lectura}
        onAlternarLeido={handleAlternarLeido}
        onEliminar={handleEliminar}
        />
      </Caja>
      <p>Libros por leer: {librosPorLeer}</p>
    </main>
  )
}

export default App
