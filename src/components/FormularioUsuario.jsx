import { useState } from "react";

function FormularioUsuario({ onAgregar }) {
  const [usuario, setUsuario] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    telefono: ""
  });

  const handleChange = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAgregar(usuario); // ✅ AQUÍ SE REGISTRA

    setUsuario({
      nombre: "",
      apellido: "",
      correo: "",
      telefono: ""
    });
  };

  return (
    <div className="container">
      <h2>Registrar Usuario</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="nombre"
          placeholder="Nombre"
          value={usuario.nombre}
          onChange={handleChange}
          required
        />

        <input
          name="apellido"
          placeholder="Apellido"
          value={usuario.apellido}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="correo"
          placeholder="Correo"
          value={usuario.correo}
          onChange={handleChange}
          required
        />

        <input
          name="telefono"
          placeholder="Teléfono"
          value={usuario.telefono}
          onChange={handleChange}
          required
        />

        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default FormularioUsuario;