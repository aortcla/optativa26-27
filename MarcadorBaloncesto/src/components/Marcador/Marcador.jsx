import '../botones.css';
import styles from './Marcador.module.css';
import { useState } from 'react';

export function Marcador(){

    const [puntosLocal, setPuntosLocal] = useState(0);
    const [puntosVisitante, setPuntosVisitante] = useState(0);

    function handleEmpezar(e){
        console.log("Evento "+e);
        console.log("¡Que empiece el partido!");
        alert("¡Que empiece el partido!");
    }

    function anotar(equipo, puntos){
        if(equipo === "Local"){
            setPuntosLocal(puntosLocal + puntos);
        }else if(equipo === "Visitante"){
            setPuntosVisitante(puntosVisitante + puntos);
        }
    }

    function reiniciarMarcador(){
        setPuntosLocal(0);
        setPuntosVisitante(0);
    }

    function difPuntos(){
        let dif = 0;

        if(puntosLocal > puntosVisitante){
            dif = puntosLocal - puntosVisitante;
        }else{
            dif = puntosVisitante - puntosLocal;
        }

        return dif;
    }

    function canastaAdicional(){
        setPuntosLocal((e) => e + 2);
        setPuntosLocal((e) => e  + 1);
        console.log(puntosLocal);
    }

    return (

        <section>
            <div className={styles.equipo} style={{borderColor: 'var(--color-local)'}}>
                <h2>Local</h2>
                <p className={styles.puntos}>{puntosLocal}</p>
                <button className="boton" onClick={() => anotar("Local", 1)}>+1</button>
                <button className="boton" onClick={() => anotar("Local", 2)}>+2</button>
                <button className="boton" onClick={() => anotar("Local", 3)}>+3</button>
                <button className='boton' onClick={canastaAdicional}>Canasta + adicional</button>
            </div>

            <div className={styles.equipo} style={{borderColor: 'var(--color-visitante)'}}>
                <h2>Visitante</h2>
                <p className={styles.puntos}>{puntosVisitante}</p>
                <button className="boton" onClick={() => anotar("Visitante", 1)}>+1</button>
                <button className="boton" onClick={() => anotar("Visitante", 2)}>+2</button>
                <button className="boton" onClick={() => anotar("Visitante", 3)}>+3</button>
            </div>

            <div>
                <button className='boton' onClick={handleEmpezar}>Empezar partido</button>
                <button className='boton' onClick={reiniciarMarcador}>Reiniciar</button>
            </div>

            <div>
                <h3>Diferencia de puntos: {difPuntos()}</h3>
            </div>

        </section>

    );

}



