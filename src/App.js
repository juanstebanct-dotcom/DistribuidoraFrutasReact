import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import FormularioUsuario from "./components/FormularioUsuario";
import ListaUsuarios from "./components/ListaUsuarios";
import "./styles.css";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  const agregarUsuario = (usuario) => {
    setUsuarios([...usuarios, usuario]);
  };

  return (
    <div>
      <Navbar />
      <Home />
      <FormularioUsuario onAgregar={agregarUsuario} />
      <ListaUsuarios usuarios={usuarios} />
    </div>
  );
}

export default App;
