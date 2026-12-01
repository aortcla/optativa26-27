export function Buscador({onBuscar}){
    return (
        <input type="text" placeholder="Buscar libro..." onInput={(e) => onBuscar(e.target.value)}></input>
    );
}