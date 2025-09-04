```python
from pydantic import BaseModel
from datetime import date

class PacienteCreate(BaseModel):
    nombre: str
    fecha_nacimiento: date
    eps: str
    estado: str
    # resto de campos opcionalmente
```