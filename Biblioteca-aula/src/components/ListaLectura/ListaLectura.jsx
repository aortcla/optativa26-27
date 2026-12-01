export function ListaLectura({ lectura, onAlternarLeido, onEliminar }) {
  if (lectura.length === 0) {
    return <p>Tu lista de lectura está vacía.</p>;
  }

  return (
    <div>
      <ul>
        {lectura.map((item) => (
          <li key={item.id}>
            <span>{item.titulo}</span>
            <span> — {item.leido ? "Leído" : "Pendiente"}</span>
            {onAlternarLeido && (
              <button type="button" onClick={() => onAlternarLeido(item.id)}>
                Marcar {item.leido ? "pendiente" : "leído"}
              </button>
            )}
            {onEliminar && (
              <button type="button" onClick={() => onEliminar(item.id)}>
                Quitar
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}