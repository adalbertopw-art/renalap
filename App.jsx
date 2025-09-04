```javascript
import React from "react";
import PacienteForm from "./components/PacienteForm";
import PacienteList from "./components/PacienteList";

export default function App() {
  return (
    <div>
      <h1>Registro y Seguimiento de Pacientes</h1>
      <PacienteForm />
      <PacienteList />
    </div>
  );
}
```