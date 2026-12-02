import styles from "./ContadorEntradas.module.css";
import { useState } from 'react';

export function ContadorEntradas(){

    const [entradas, setEntradas] = useState(0);

    function sumaEntrada(){
        setEntradas(entradas + 1);
    }

    function restaEntrada(e){
        if(entradas !== 0){
            e.target.disabled = false;
            setEntradas(entradas - 1);
        }else{
            e.target.disabled = true;
        }
    }

    return (
        <div className={styles.contador}>
            <h2>2. Entradas</h2>
            <button onClick={restaEntrada}>-</button>
            <span>{entradas}</span>
            <button onClick={sumaEntrada}>+</button>
        </div>
    );
    
}