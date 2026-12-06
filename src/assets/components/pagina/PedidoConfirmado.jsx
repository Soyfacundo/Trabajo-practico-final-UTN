export function PedidoConfirmado({ usuario }) {
  return (
    <div className="pedido-confirmado" role="status">
      Pedido confirmado correctamente.{" "}
      {usuario?.email
        ? `Enviaremos el detalle de tu compra a ${usuario.email}.`
        : "Gracias por elegir Atelier Sur."}
    </div>
  );
}
