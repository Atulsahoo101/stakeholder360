# app/routers/outreach.py
from typing import List

from fastapi import APIRouter, Depends
from psycopg2.extensions import connection as PgConnection

from ..database import get_db
from ..schemas import OutreachActivity, OutreachCreate
# from .auth_routes import get_current_user

router = APIRouter(prefix="/outreach", tags=["outreach"])


@router.get("", response_model=List[OutreachActivity])
def list_outreach(
    # current_user: str = Depends(get_current_user),
    db: PgConnection = Depends(get_db),
):
    cur = db.cursor()
    cur.execute(
        """
        SELECT
          id,
          stakeholder_id,
          date,
          type,
          subject,
          outcome,
          notes,
          performed_by
        FROM outreach_activities
        ORDER BY date DESC
        """
    )
    return cur.fetchall()


@router.get("/stakeholder/{stakeholder_id}", response_model=List[OutreachActivity])
def list_outreach_for_stakeholder(
    stakeholder_id: int,
    # current_user: str = Depends(get_current_user),
    db: PgConnection = Depends(get_db),
):
    cur = db.cursor()
    cur.execute(
        """
        SELECT
          id,
          stakeholder_id,
          date,
          type,
          subject,
          outcome,
          notes,
          performed_by
        FROM outreach_activities
        WHERE stakeholder_id = %s
        ORDER BY date DESC
        """,
        (stakeholder_id,),
    )
    return cur.fetchall()


@router.post("", response_model=OutreachActivity)
def create_outreach(
    payload: OutreachCreate,
    # current_user: str = Depends(get_current_user),
    db: PgConnection = Depends(get_db),
):
    cur = db.cursor()
    cur.execute(
        """
        INSERT INTO outreach_activities
          (stakeholder_id, date, type, subject, outcome, notes, performed_by)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
        RETURNING
          id,
          stakeholder_id,
          date,
          type,
          subject,
          outcome,
          notes,
          performed_by
        """,
        (
            payload.stakeholder_id,
            payload.date,
            payload.type,
            payload.subject,
            payload.outcome,
            payload.notes,
            payload.performed_by,
        ),
    )
    row = cur.fetchone()
    db.commit()
    return row
