export function CampoNombre({ value, onChange }) {
  return (
    <div className="campo">
      <label htmlFor="nombre">Nombre completo:</label>
      <input
        type="text"
        id="nombre"
        name="nombre"
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}
