import { BrowserRouter, Routes, Route } from "react-router-dom";
import Usuarios from "./Components/Usuarios";
import CrearUsuario from "./Components/CrearUsuario";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Usuarios />} />
        <Route path="/crear-usuario" element={<CrearUsuario />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
