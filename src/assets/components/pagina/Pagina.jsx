import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useFormulario } from "../../FormularioContext";
import "./pagina.css";
import { PRODUCTOS, CATEGORIAS } from "./productos.js";
import { TiendaHeader } from "./TiendaHeader.jsx";
import { TiendaHero } from "./TiendaHero.jsx";
import { PedidoConfirmado } from "./PedidoConfirmado.jsx";
import { FiltrosCatalogo } from "./FiltrosCatalogo.jsx";
import { Catalogo } from "./Catalogo.jsx";
import { TiendaFooter } from "./TiendaFooter.jsx";
import { BolsaDrawer } from "./Bolsa.jsx";

export default function PaginaTienda() {
  const { usuario, cerrarSesion } = useFormulario();
  const navigate = useNavigate();

  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [tallesSeleccionados, setTallesSeleccionados] = useState(() =>
    Object.fromEntries(PRODUCTOS.map((p) => [p.id, p.talles[0]]))
  );
  const [bolsa, setBolsa] = useState([]);
  const [bolsaAbierta, setBolsaAbierta] = useState(false);
  const [agregadoId, setAgregadoId] = useState(null);
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  const productosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return PRODUCTOS.filter((producto) => {
      const coincideCategoria =
        categoriaActiva === "Todos" || producto.categoria === categoriaActiva;
      const coincideTexto =
        !texto ||
        producto.nombre.toLowerCase().includes(texto) ||
        producto.descripcion.toLowerCase().includes(texto);
      return coincideCategoria && coincideTexto;
    });
  }, [categoriaActiva, busqueda]);

  const totalItems = useMemo(
    () => bolsa.reduce((acc, item) => acc + item.cantidad, 0),
    [bolsa]
  );

  const totalPrecio = useMemo(
    () => bolsa.reduce((acc, item) => acc + item.precio * item.cantidad, 0),
    [bolsa]
  );

  const seleccionarTalle = (productoId, talle) => {
    setTallesSeleccionados((prev) => ({
      ...prev,
      [productoId]: talle,
    }));
  };

  const agregarABolsa = (producto) => {
    const talle = tallesSeleccionados[producto.id] || producto.talles[0];
    setPedidoConfirmado(false);

    setBolsa((prev) => {
      const existente = prev.find(
        (item) => item.id === producto.id && item.talle === talle
      );
      if (existente) {
        return prev.map((item) =>
          item.id === producto.id && item.talle === talle
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          talle,
          cantidad: 1,
        },
      ];
    });

    setAgregadoId(producto.id);
    window.setTimeout(() => {
      setAgregadoId((actual) => (actual === producto.id ? null : actual));
    }, 1200);
  };

  const actualizarCantidad = (id, talle, delta) => {
    setBolsa((prev) =>
      prev
        .map((item) =>
          item.id === id && item.talle === talle
            ? { ...item, cantidad: item.cantidad + delta }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const quitarDeBolsa = (id, talle) => {
    setBolsa((prev) =>
      prev.filter((item) => !(item.id === id && item.talle === talle))
    );
  };

  const confirmarPedido = () => {
    setBolsa([]);
    setBolsaAbierta(false);
    setPedidoConfirmado(true);
  };

  const volverAlFormulario = () => {
    cerrarSesion();
    navigate("/");
  };

  return (
    <div className="tienda-pagina">
      <TiendaHeader
        usuario={usuario}
        totalItems={totalItems}
        onCerrarSesion={volverAlFormulario}
        onAbrirBolsa={() => setBolsaAbierta(true)}
      />

      <TiendaHero />

      <main id="catalogo" className="tienda-main">
        {pedidoConfirmado && <PedidoConfirmado usuario={usuario} />}

        <FiltrosCatalogo
          categorias={CATEGORIAS}
          categoriaActiva={categoriaActiva}
          onCategoriaChange={setCategoriaActiva}
          busqueda={busqueda}
          onBusquedaChange={setBusqueda}
        />

        <Catalogo
          productos={productosFiltrados}
          tallesSeleccionados={tallesSeleccionados}
          agregadoId={agregadoId}
          onSeleccionarTalle={seleccionarTalle}
          onAgregar={agregarABolsa}
        />
      </main>

      <TiendaFooter />

      <BolsaDrawer
        abierta={bolsaAbierta}
        items={bolsa}
        totalItems={totalItems}
        totalPrecio={totalPrecio}
        onCerrar={() => setBolsaAbierta(false)}
        onActualizarCantidad={actualizarCantidad}
        onQuitar={quitarDeBolsa}
        onConfirmar={confirmarPedido}
      />
    </div>
  );
}
