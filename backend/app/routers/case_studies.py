# app/routers/case_studies.py
from typing import List

from fastapi import APIRouter, Depends
from psycopg2.extensions import connection as PgConnection

from ..database import get_db
from ..schemas import CaseStudy
# from .auth_routes import get_current_user

router = APIRouter(prefix="/case-studies", tags=["case-studies"])


@router.get("", response_model=List[CaseStudy])
def list_case_studies(
    # current_user: str = Depends(get_current_user),
    db: PgConnection = Depends(get_db),
):
    cur = db.cursor()
    cur.execute(
        """
        SELECT
          id,
          title,
          industry,
          summary,
          COALESCE(outcomes, '{}') AS outcomes
        FROM case_studies
        ORDER BY title
        """
    )
    return cur.fetchall()
