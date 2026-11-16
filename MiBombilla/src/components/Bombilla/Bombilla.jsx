import { use, useState } from "react";
import "./Bombilla.css";

export function Bombilla(){

    const [encender, setEncender] = useState({
        estado:false,
        parr: "La luz está apagada",
        btn: "Encender",
        estilo: "apagada"
    });

    function handleBombilla(){
        if(!encender.estado){//luz apagada
            setEncender({
                estado:true,
                parr: "La luz está encendida",
                btn: "Apagar",
                estilo: "encendida"
            })
        }else{//luz encendida
            setEncender({
                estado:false,
                parr: "La luz está apagada",
                btn: "Encender",
                estilo: "apagada"
            })
        }
    }

    return (
        <div className="general">
            <p>{encender.parr}</p>
            <div className={encender.estilo}></div>
            <button onClick={handleBombilla}>{encender.btn}</button>
        </div>
    )

}