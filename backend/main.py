# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import auth_routes, stakeholders, case_studies, outreach

app = FastAPI(title="Stakeholder360 API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://app-stakeholder360-frontend-ggd7bhf0bxemfzdf.centralus-01.azurewebsites.net"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_routes.router)
app.include_router(stakeholders.router)
app.include_router(case_studies.router)
app.include_router(outreach.router)


@app.get("/")
def root():
    return {"message": "Stakeholder360 backend is running"}
