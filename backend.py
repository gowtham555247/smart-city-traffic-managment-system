from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random
from typing import List
from pydantic import BaseModel

app = FastAPI()

# Allow frontend to access backend API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev only; in prod, specify your frontend URL
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define data models
class IntersectionStatus(BaseModel):
    intersection_id: int
    direction: str
    vehicle_count: int
    traffic_light: str

# Simulated intersections
INTERSECTIONS = [1, 2, 3]

@app.get("/traffic", response_model=List[IntersectionStatus])
def get_traffic_status():
    statuses = []
    for i in INTERSECTIONS:
        for direction in ["North-South", "East-West"]:
            vehicle_count = random.randint(0, 50)
            # Simple logic: if vehicle_count > 25 green else red
            light = "GREEN" if vehicle_count > 25 else "RED"
            statuses.append(
                IntersectionStatus(
                    intersection_id=i,
                    direction=direction,
                    vehicle_count=vehicle_count,
                    traffic_light=light,
                )
            )
    return statuses
