export function TarjetaLibro({titulo, autor, paginas, disponible = true, enLista, onAñadir}){

    const desactivado = !disponible || enLista;

    return (
        <div>
            <h3>{titulo}</h3>
            <p>Autor: {autor}</p>
            <p>Paginas: {paginas}</p>
            {paginas < 200 && <p>Lectura Corta</p>}
            <p style={{color: disponible ? "green" : "grey"}}>Disponible: {disponible ? "Disponible" : "Prestado"}</p>
            <button type="button" onClick={onAñadir} disabled={desactivado}>
                Añadir a mi lista
            </button>
        </div>
    );

}