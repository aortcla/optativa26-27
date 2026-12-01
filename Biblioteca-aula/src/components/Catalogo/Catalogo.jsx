import { TarjetaLibro } from "../TarjetaLibro/TarjetaLibro";

export function Catalogo({ libros, onAñadir, lectura }) {
    if (libros.length === 0) {
        return <p>No hay libros en el catálogo</p>;
    }

    return (
        <div>
            {libros.map((libro) => {
                const enLista = lectura.filter((item) => item.id === libro.id).length > 0;

                return (
                    <TarjetaLibro
                        key={libro.id}
                        titulo={libro.titulo}
                        autor={libro.autor}
                        paginas={libro.paginas}
                        disponible={libro.disponible}
                        enLista={enLista}
                        onAñadir={() => onAñadir(libro)}
                    />
                );
            })}
        </div>
    );
}