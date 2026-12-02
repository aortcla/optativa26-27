import { pelicula } from "./datos";
import { sesiones } from "./datos";
import styles from "./App.module.css";
import { SelectorSesion } from "./components/SelectorSesion/SelectorSesion";
import { ContadorEntradas } from "./components/ContadorEntradas/ContadorEntradas";
import { ResumenCompra } from "./components/ResumenCompra/ResumenCompra";

function App() {
  
  return (
    <main className={styles.app}>
      <h1>{pelicula}</h1>
      <SelectorSesion sesiones={sesiones}/>
      <ContadorEntradas/>
      <ResumenCompra/>
    </main>
  );
}

export default App;
