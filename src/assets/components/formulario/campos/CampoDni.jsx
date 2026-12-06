export function CampoDni({ value, onChange }) {
  return (
    <div className="campo">
      <label htmlFor="dni">DNI:</label>
      <input
        type="text"
        id="dni"
        name="dni"
        inputMode="numeric"
        pattern="[0-9]{7,8}"
        title="Ingresa un DNI de 7 u 8 dígitos"
        value={value}
        onChange={onChange}
        placeholder="Ingresa tu DNI"
        maxLength={8}
        required
      />
    </div>
  );
}
