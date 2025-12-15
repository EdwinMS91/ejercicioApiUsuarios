import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CrearUsuario() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const crearUsuario = async (e) => {
    e.preventDefault();

    const nuevoUsuario = {
      nombre,
      email,
      password
    };

    const res = await fetch(
      "https://zrzycperxyehxaukzmeq.supabase.co/rest/v1/usuarios",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyenljcGVyeHllaHhhdWt6bWVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MDc1MjAsImV4cCI6MjA3MzA4MzUyMH0.0Mzd_1B0GGXQIldF8LleqVlQwtWURD6NKf4d28eaKLo",
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyenljcGVyeHllaHhhdWt6bWVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MDc1MjAsImV4cCI6MjA3MzA4MzUyMH0.0Mzd_1B0GGXQIldF8LleqVlQwtWURD6NKf4d28eaKLo",
          Prefer: "return=representation"
        },
        body: JSON.stringify(nuevoUsuario)
      }
    );

    const data = await res.json();
    console.log("USUARIO CREADO:", data);

    navigate("/");
    window.location.reload();
  };

  return (
    <div>
      <h1>Crear Usuario</h1>

      <form onSubmit={crearUsuario}>
        <input
          type="text"
          placeholder="Nombre"
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default CrearUsuario;
