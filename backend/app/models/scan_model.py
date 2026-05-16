from sqlalchemy import Column, Integer, String, Float

from app.database.database import Base

class ScanHistory(Base):

    __tablename__ = "scan_history"

    id = Column(Integer, primary_key=True, index=True)

    filename = Column(String)

    entropy = Column(Float)

    ai_prediction = Column(String)

    powershell_detected = Column(String)

    file_size = Column(Integer)