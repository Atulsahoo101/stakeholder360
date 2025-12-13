from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime
from app.database import get_db
from app.models import OutreachActivity
from app.schemas import OutreachCreate, OutreachOut
from app.auth import get_current_user

router = APIRouter(prefix="/activities", tags=["Activities"])

@router.get("/", response_model=list[OutreachOut])
def list_activities(db: Session = Depends(get_db),
                    user=Depends(get_current_user)):
    return db.query(OutreachActivity).order_by(OutreachActivity.date.desc()).all()


@router.post("/", response_model=OutreachOut)
def create_activity(data: OutreachCreate,
                    db: Session = Depends(get_db),
                    user=Depends(get_current_user)):
    act = OutreachActivity(
        id=str(datetime.utcnow().timestamp()),
        stakeholder_id=data.stakeholder_id,
        type=data.type,
        subject=data.subject,
        outcome=data.outcome,
        notes=data.notes,
        performed_by=user.name,
        date=datetime.utcnow()
    )
    db.add(act)
    db.commit()
    db.refresh(act)
    return act
