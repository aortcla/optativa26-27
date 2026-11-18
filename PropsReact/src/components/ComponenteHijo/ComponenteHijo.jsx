import { useState } from "react";
import "./ComponenteHijo.css";


export function ComponenteHijo({nombre, edad, children, comentario, enviarDatos}){

    const [comentarioHijo, setComentarioHijo] = useState(comentario);

    const handleClick = () => {
        enviarDatos(comentarioHijo);
    }

    return(
        <div className="claseCard">
            <div className="claseHeader">
                {children}
            </div>

            <div className="claseBody">
                <p><strong>Nombre </strong>{nombre}</p>
                <p><strong>Edad </strong>{edad}</p>
                <label htmlFor=""><strong>Comentario: </strong></label>
                <br/>
                <textarea cols="25" rows="10" 
                defaultValue={comentarioHijo} 
                onChange={(e)=> setComentarioHijo(e.target.value)}></textarea>
            </div>

            <button onClick={handleClick}>Enviar datos</button>
        </div>
    );
}