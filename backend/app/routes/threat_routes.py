import os

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Depends
)

from sqlalchemy.orm import Session

from app.services.threat_analyzer import analyze_file

from app.database.database import (
    SessionLocal,
    engine
)

from app.models.scan_model import ScanHistory
from app.database.database import Base

Base.metadata.create_all(bind=engine)

router = APIRouter()

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()

@router.post("/scan-file")
async def scan_file(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    result = analyze_file(file_path)

    scan = ScanHistory(
        filename=result["filename"],
        entropy=result["entropy"],
        ai_prediction=result["ai_prediction"],
        powershell_detected=str(
            result["powershell_detected"]
        ),
        file_size=result["file_size_bytes"]
    )

    db.add(scan)

    db.commit()

    return result

@router.get("/scan-history")
def get_scan_history(
    db: Session = Depends(get_db)
):

    scans = db.query(ScanHistory).all()

    return scans