# app/routers/stakeholders.py
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from psycopg2.extensions import connection as PgConnection

from ..database import get_db
from ..schemas import Stakeholder
# from .auth_routes import get_current_user

router = APIRouter(prefix="/stakeholders", tags=["stakeholders"])

@router.get("", response_model=List[Stakeholder])
def list_stakeholders(
    # current_user: str = Depends(get_current_user),
    db: PgConnection = Depends(get_db),
):
    cur = db.cursor()
    cur.execute(
        """
        SELECT
        id,
        name,
        title,
        designation,
        designation_seniority,
        company,
        department,
        location,
        email,
        phone,
        linkedin_url,
        photo_url,
        bio,
        COALESCE(projects, '{}') AS projects,
        COALESCE(interests, '{}') AS interests,
        reports_to,
        reporting_manager_title,
        COALESCE(direct_reports, '{}') AS direct_reports,
        last_contact,
        next_follow_up,
        relationship,
        account_name,
        client_name,
        subsidiary_vertical,
        working_group,
        business_unit,
        business_group,
        business_segment,
        business_functions,
        service_line,
        lead_priority,
        COALESCE(mathco_linkedin_connects, '{}') AS mathco_linkedin_connects,
        COALESCE(mutual_connections, '{}') AS mutual_connections,
        introduction_path,
        pursued_in_past,
        background_context,
        who_will_reach_out,
        COALESCE(lever_for_reachout, '{}') AS lever_for_reachout,
        lead_status,
        COALESCE(contractor_companies, '{}') AS contractor_companies
        FROM stakeholders
        ORDER BY company, name;

        """
    )
    return cur.fetchall()
@router.get("/{stakeholder_id}", response_model=Stakeholder)
def get_stakeholder(
    stakeholder_id: int,
    # current_user: str = Depends(get_current_user),
    db: PgConnection = Depends(get_db),
):
    cur = db.cursor()
    cur.execute(
        """
        SELECT
            id,
            name,
            title,
            designation,
            designation_seniority,
            company,
            department,
            location,
            email,
            phone,
            linkedin_url,
            photo_url,
            bio,
            COALESCE(projects, '{}') AS projects,
            COALESCE(interests, '{}') AS interests,
            reports_to,
            reporting_manager_title,
            COALESCE(direct_reports, '{}') AS direct_reports,
            last_contact,
            next_follow_up,
            relationship,
            account_name,
            client_name,
            subsidiary_vertical,
            working_group,
            business_unit,
            business_group,
            business_segment,
            business_functions,
            service_line,
            lead_priority,
            COALESCE(mathco_linkedin_connects, '{}') AS mathco_linkedin_connects,
            COALESCE(mutual_connections, '{}') AS mutual_connections,
            introduction_path,
            pursued_in_past,
            background_context,
            who_will_reach_out,
            COALESCE(lever_for_reachout, '{}') AS lever_for_reachout,
            lead_status,
            COALESCE(contractor_companies, '{}'::jsonb) AS contractor_companies
        FROM stakeholders
        WHERE id = %s
        """,
        (stakeholder_id,),
    )
    row = cur.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Stakeholder not found")
    return row
