import { ProductoCard } from "./ProductoCard.jsx";

export function Catalogo({
  productos,
  tallesSeleccionados,
  agregadoId,
  onSeleccionarTalle,
  onAgregar,
}) {
  if (productos.length === 0) {
    return (
      <div className="estado-vacio">
        No encontramos prendas que coincidan con tu búsqueda.
      </div>
    );
  }

  return (
    <div className="catalogo-grid">
      {productos.map((producto) => {
        const talleActivo =
          tallesSeleccionados[producto.id] || producto.talles[0];
        const recienAgregado = agregadoId === producto.id;

        return (
          <ProductoCard
            key={producto.id}
            producto={producto}
            talleActivo={talleActivo}
            recienAgregado={recienAgregado}
            onSeleccionarTalle={onSeleccionarTalle}
            onAgregar={onAgregar}
          />
        );
      })}
    </div>
  );
}
