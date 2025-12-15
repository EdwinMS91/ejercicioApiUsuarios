import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  const obtenerUsuarios = async () => {
    const res = await fetch(
      "https://zrzycperxyehxaukzmeq.supabase.co/rest/v1/usuarios",
      {
        headers: {
          apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyenljcGVyeHllaHhhdWt6bWVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MDc1MjAsImV4cCI6MjA3MzA4MzUyMH0.0Mzd_1B0GGXQIldF8LleqVlQwtWURD6NKf4d28eaKLo",
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyenljcGVyeHllaHhhdWt6bWVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MDc1MjAsImV4cCI6MjA3MzA4MzUyMH0.0Mzd_1B0GGXQIldF8LleqVlQwtWURD6NKf4d28eaKLo"
        }
      }
    );

    const data = await res.json();
    setUsuarios(data);
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  return (
    <div>
      <h1>Usuarios</h1>
      <Link to="/crear-usuario">Crear Usuario</Link>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Fecha Registro</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id_usuario}>
              <td>{u.id_usuario}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.fecha_registro}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Usuarios;
