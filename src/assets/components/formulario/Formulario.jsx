import { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ESTADO_INICIAL,
  FormularioContext,
  useFormulario,
} from "../../FormularioContext";
import "../../Formulario.css";
import { CampoNombre } from "./campos/CampoNombre.jsx";
import { CampoEmail } from "./campos/CampoEmail.jsx";
import { CampoTelefono } from "./campos/CampoTelefono.jsx";
import { CampoDni } from "./campos/CampoDni.jsx";

export function FormularioProvider({ children }) {
  const [formData, setFormData] = useState(ESTADO_INICIAL);
  const [usuario, setUsuario] = useState(null);

  const resetForm = useCallback(() => setFormData({ ...ESTADO_INICIAL }), []);
  const cerrarSesion = useCallback(() => {
    setUsuario(null);
    setFormData({ ...ESTADO_INICIAL });
  }, []);

  const value = useMemo(
    () => ({
      formData,
      setFormData,
      resetForm,
      usuario,
      setUsuario,
      cerrarSesion,
    }),
    [formData, resetForm, usuario, cerrarSesion]
  );

  return (
    <FormularioContext.Provider value={value}>
      {children}
    </FormularioContext.Provider>
  );
}

export function Formulario() {
  const { formData, setFormData, resetForm, setUsuario } = useFormulario();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setUsuario({ ...formData });
    resetForm();
    navigate("/tienda");
  };

  return (
    <div className="contenedor">
      <form className="formulario" onSubmit={handleSubmit}>
        <h1 className="h1">Registro de Usuario</h1>

        <p className="parrafo">
          Completa el formulario con tus datos personales.
        </p>

        <fieldset>
          <legend className="legend">Datos personales</legend>

          <div className="campos-grid">
            <CampoNombre value={formData.nombre} onChange={handleChange} />

            <CampoEmail value={formData.email} onChange={handleChange} />

            <CampoTelefono value={formData.telefono} onChange={handleChange} />

            <CampoDni value={formData.dni} onChange={handleChange} />
          </div>
        </fieldset>

        <div className="botones-formulario">
          <button type="submit" className="btn-enviar">
            Iniciar Sesion
          </button>
        </div>
      </form>
    </div>
  );
}
