export function CampoTelefono({ value, onChange }) {
  return (
    <div className="campo">
      <label htmlFor="telefono">Teléfono:</label>
      <input
        type="tel"
        id="telefono"
        name="telefono"
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}
