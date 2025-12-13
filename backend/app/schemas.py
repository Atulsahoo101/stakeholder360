# app/schemas.py
from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, EmailStr


# ===== Auth =====




class UserLogin(BaseModel):
    email: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str


class RefreshTokenRequest(BaseModel):
    refresh_token: str






class ContractorCompany(BaseModel):
    name: str
    count: int
# ===== Stakeholders =====

class Stakeholder(BaseModel):
    # Primary
    id: Optional[str]
    name: str
    title: Optional[str] = None

    # Designation
    designation: Optional[str] = None
    designation_seniority: Optional[str] = None

    # Company structure
    company: Optional[str] = None
    department: Optional[str] = None

    # Contact info
    location: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    linkedin_url: Optional[str] = None
    photo_url: Optional[str] = None

    # Bio / details
    bio: Optional[str] = None

    # Arrays
    projects: List[str] = []
    interests: List[str] = []
    direct_reports: List[str] = []
    mathco_linkedin_connects: List[str] = []
    mutual_connections: List[str] = []
    lever_for_reachout: List[str] = []

    # Dates
    last_contact: Optional[datetime] = None
    next_follow_up: Optional[datetime] = None

    # Relationship
    relationship: Optional[str] = None

    # Business metadata
    account_name: Optional[str] = None
    client_name: Optional[str] = None
    subsidiary_vertical: Optional[str] = None
    working_group: Optional[str] = None
    business_unit: Optional[str] = None
    business_group: Optional[str] = None
    business_segment: Optional[str] = None
    business_functions: Optional[str] = None
    service_line: Optional[str] = None

    # Lead metadata
    lead_priority: Optional[str] = None
    lead_status: Optional[str] = None

    # Outreach assistance
    who_will_reach_out: Optional[str] = None
    introduction_path: Optional[str] = None
    pursued_in_past: Optional[bool] = None
    background_context: Optional[str] = None

    # Hierarchy
    reports_to: Optional[str] = None
    reporting_manager_title: Optional[str] = None

    # JSONB
    contractor_companies: List[ContractorCompany] = []




# ===== Case Studies =====

class CaseStudy(BaseModel):
    id: Optional[int]
    title: str
    industry: str
    summary: Optional[str] = None
    outcomes: List[str] = []


# ===== Outreach =====

class OutreachActivity(BaseModel):
    id: Optional[int]
    stakeholder_id: int
    date: datetime
    type: str
    subject: Optional[str] = None
    outcome: str
    notes: Optional[str] = None
    performed_by: str


class OutreachCreate(BaseModel):
    stakeholder_id: int
    date: datetime
    type: str
    subject: Optional[str] = None
    outcome: str
    notes: Optional[str] = None
    performed_by: str
