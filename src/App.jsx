import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Formulario, FormularioProvider } from "./assets/components/formulario/Formulario.jsx";
import { useFormulario } from "./assets/FormularioContext.js";
import PaginaTienda from "./assets/components/pagina/Pagina.jsx";

function RutaPrivada({ children }) {
  const { usuario } = useFormulario();

  return usuario ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <FormularioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Formulario />} />
          <Route
            path="/tienda"
            element={
              <RutaPrivada>
                <PaginaTienda />
              </RutaPrivada>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </FormularioProvider>
  );
}

export default App;
