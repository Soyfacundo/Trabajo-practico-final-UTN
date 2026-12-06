export function FiltrosCatalogo({
  categorias,
  categoriaActiva,
  onCategoriaChange,
  busqueda,
  onBusquedaChange,
}) {
  return (
    <div className="tienda-controles">
      <div className="categorias-lista" role="tablist" aria-label="Categorías">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            className={`categoria-btn ${
              categoriaActiva === categoria ? "activa" : ""
            }`}
            onClick={() => onCategoriaChange(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      <input
        type="search"
        className="buscador-input"
        placeholder="Buscar prenda..."
        aria-label="Buscar prenda"
        value={busqueda}
        onChange={(e) => onBusquedaChange(e.target.value)}
      />
    </div>
  );
}
