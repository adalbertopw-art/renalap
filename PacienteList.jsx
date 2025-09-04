```javascript
import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function PacienteList() {
  const [pacientes, setPacientes] = useState([]);
  useEffect(() => {
    api.get("/pacientes/").then(res => setPacientes(res.data));
  }, []);
  return (
    <div>
      <h2>Pacientes en Lista de Espera</h2>
      <ul>
        {pacientes.map(p => (
          <li key={p.id}>{p.nombre} – {p.eps} – {p.estado}</li>
        ))}
      </ul>
    </div>
  );
}
```