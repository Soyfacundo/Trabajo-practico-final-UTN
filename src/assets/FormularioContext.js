import { createContext, useContext } from "react";

export const ESTADO_INICIAL = {
  nombre: "",
  email: "",
  telefono: "",
  dni: "",
};

export const FormularioContext = createContext(null);

export function useFormulario() {
  const context = useContext(FormularioContext);

  if (!context) {
    throw new Error(
      "useFormulario debe usarse dentro de un FormularioProvider"
    );
  }

  return context;
}
