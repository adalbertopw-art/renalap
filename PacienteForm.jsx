```javascript
import React, { useState } from "react";
import { api } from "../api";

export default function PacienteForm() {
  const [form, setForm] = useState({ nombre:"", fecha_nacimiento:"", eps:"", estado:"Nuevo" });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    api.post("/pacientes/", form).then(()=> window.location.reload());
  };
  return (
    <form onSubmit={handleSubmit}>
      <input name="nombre" placeholder="Nombre" onChange={handleChange} required/>
      <input name="fecha_nacimiento" type="date" onChange={handleChange} required/>
      <input name="eps" placeholder="EPS" onChange={handleChange} required/>
      <button type="submit">Agregar Paciente</button>
    </form>
  );
}
```