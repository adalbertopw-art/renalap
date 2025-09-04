```python
from sqlalchemy import Column, Integer, String, Date
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class Paciente(Base):
    __tablename__ = "pacientes"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, index=True)
    fecha_nacimiento = Column(Date)
    eps = Column(String)
    estado = Column(String)
    # aquí se añaden los demás campos de la plantilla…
```