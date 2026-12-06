import { formatoPrecio } from "./formatoPrecio.js";

export function BolsaDrawer({
  abierta,
  items,
  totalItems,
  totalPrecio,
  onCerrar,
  onActualizarCantidad,
  onQuitar,
  onConfirmar,
}) {
  if (!abierta) {
    return null;
  }

  return (
    <div
      className="bolsa-overlay"
      onClick={onCerrar}
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compras"
    >
      <aside className="bolsa-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="bolsa-header">
          <h2>Tu Bolsa ({totalItems})</h2>
          <button
            type="button"
            className="bolsa-cerrar"
            aria-label="Cerrar bolsa"
            onClick={onCerrar}
          >
            ×
          </button>
        </div>

        <div className="bolsa-items">
          {items.length === 0 ? (
            <p className="tienda-saludo">
              Tu bolsa está vacía. Agrega prendas del catálogo para comenzar.
            </p>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.talle}`} className="bolsa-item">
                <div>
                  <p className="bolsa-item-titulo">{item.nombre}</p>
                  <span className="bolsa-item-meta">
                    Talle: {item.talle} · {formatoPrecio(item.precio)}
                  </span>
                  <div className="bolsa-controles">
                    <button
                      type="button"
                      className="bolsa-cant-btn"
                      onClick={() =>
                        onActualizarCantidad(item.id, item.talle, -1)
                      }
                      aria-label="Disminuir cantidad"
                    >
                      -
                    </button>
                    <span>{item.cantidad}</span>
                    <button
                      type="button"
                      className="bolsa-cant-btn"
                      onClick={() =>
                        onActualizarCantidad(item.id, item.talle, 1)
                      }
                      aria-label="Aumentar cantidad"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="bolsa-quitar"
                      onClick={() => onQuitar(item.id, item.talle)}
                    >
                      Quitar
                    </button>
                  </div>
                </div>

                <strong>{formatoPrecio(item.precio * item.cantidad)}</strong>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="bolsa-footer">
            <div className="bolsa-total">
              <span>Total</span>
              <span>{formatoPrecio(totalPrecio)}</span>
            </div>
            <button type="button" className="btn-agregar" onClick={onConfirmar}>
              Confirmar pedido
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
