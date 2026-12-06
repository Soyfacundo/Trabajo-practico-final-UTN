export function TiendaHero() {
  return (
    <section className="tienda-hero">
      <div className="tienda-hero-inner">
        <div>
          <span className="hero-etiqueta">Nueva Colección</span>
          <h2 className="hero-titulo">
            Prendas esenciales pensadas para durar cada temporada.
          </h2>
          <p className="hero-texto">
            Descubre nuestra selección de abrigos, camisas de lino, pantalones
            sastreros y calzado artesanal confeccionados con materiales nobles.
          </p>
          <a href="#catalogo" className="hero-cta">
            Ver catálogo
          </a>
        </div>

        <aside className="hero-tarjeta">
          <h3 className="hero-tarjeta-titulo">Beneficios de tu cuenta</h3>
          <ul className="hero-tarjeta-lista">
            <li>Envíos sin cargo a todo el país desde $70.000</li>
            <li>Primer cambio de talle gratuito dentro de los 30 días</li>
            <li>Hasta 6 cuotas sin interés en toda la tienda</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
