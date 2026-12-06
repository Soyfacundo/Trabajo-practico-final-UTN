import { PrendaIlustracion } from "./PrendaIlustracion.jsx";
import { formatoPrecio } from "./formatoPrecio.js";

export function ProductoCard({
  producto,
  talleActivo,
  recienAgregado,
  onSeleccionarTalle,
  onAgregar,
}) {
  return (
    <article className="producto-card">
      <div
        className="producto-visual"
        style={{ backgroundColor: producto.fondo }}
      >
        {producto.badge && (
          <span className="producto-badge">{producto.badge}</span>
        )}
        <PrendaIlustracion
          tipo={producto.tipo}
          color={producto.colorPrenda}
        />
      </div>

      <div className="producto-info">
        <span className="producto-categoria">{producto.categoria}</span>
        <h3 className="producto-nombre">{producto.nombre}</h3>
        <p className="producto-desc">{producto.descripcion}</p>

        <div className="producto-precio-fila">
          <span className="producto-precio">
            {formatoPrecio(producto.precio)}
          </span>
        </div>

        <div className="talles-fila" aria-label="Seleccionar talle">
          {producto.talles.map((talle) => (
            <button
              key={talle}
              type="button"
              className={`talle-btn ${
                talleActivo === talle ? "activo" : ""
              }`}
              onClick={() => onSeleccionarTalle(producto.id, talle)}
            >
              {talle}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn-agregar"
          onClick={() => onAgregar(producto)}
        >
          {recienAgregado
            ? "Agregado a la bolsa ✓"
            : "Agregar a la bolsa"}
        </button>
      </div>
    </article>
  );
}
