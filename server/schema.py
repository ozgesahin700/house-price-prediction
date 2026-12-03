
from pydantic import BaseModel

class Input(BaseModel):
    location: str
    sqft: float
    bhk: int
    bath: int

class Output(BaseModel):
    estimated_price: float
