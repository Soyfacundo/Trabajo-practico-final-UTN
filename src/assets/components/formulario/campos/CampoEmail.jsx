export function CampoEmail({ value, onChange }) {
  return (
    <div className="campo">
      <label htmlFor="email">Correo electrónico:</label>
      <input
        type="email"
        id="email"
        name="email"
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}
