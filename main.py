```python
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, Paciente
from schemas import PacienteCreate

app = FastAPI(title="Renal Transplant Local App")
Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/pacientes/", response_model=PacienteCreate)
def crear_paciente(paciente: PacienteCreate, db: Session = Depends(get_db)):
    db_p = Paciente(**paciente.dict())
    db.add(db_p); db.commit(); db.refresh(db_p)
    return db_p

@app.get("/pacientes/")
def listar_pacientes(db: Session = Depends(get_db)):
    return db.query(Paciente).all()
```