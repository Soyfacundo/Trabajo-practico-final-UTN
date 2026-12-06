export function TiendaHeader({
  usuario,
  totalItems,
  onCerrarSesion,
  onAbrirBolsa,
}) {
  return (
    <header className="tienda-header">
      <div className="tienda-header-inner">
        <div className="tienda-marca">
          <h1 className="tienda-logo">Indumentaria Facundo</h1>
          <span className="tienda-submarca">Indumentaria Contemporánea</span>
        </div>

        <div className="tienda-acciones">
          {usuario?.nombre ? (
            <span className="tienda-saludo">
              Bienvenido/a, <strong>{usuario.nombre}</strong>
            </span>
          ) : (
            <span className="tienda-saludo">Visitante</span>
          )}

          <button
            type="button"
            className="btn-secundario"
            onClick={onCerrarSesion}
          >
            {usuario ? "Cerrar sesión" : "Ir al registro"}
          </button>

          <button type="button" className="btn-bolsa" onClick={onAbrirBolsa}>
            Bolsa ({totalItems})
          </button>
        </div>
      </div>
    </header>
  );
}
