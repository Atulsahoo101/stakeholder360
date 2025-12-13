from sqlalchemy import Column, String, Integer, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    name = Column(String)

    stakeholders = relationship("Stakeholder", back_populates="owner")


class Stakeholder(Base):
    __tablename__ = "stakeholders"

    id = Column(String, primary_key=True)
    owner_id = Column(Integer, ForeignKey("users.id"))

    name = Column(String)
    title = Column(String)
    designation = Column(String)
    designation_seniority = Column(String)
    company = Column(String)
    department = Column(String)
    location = Column(String)
    email = Column(String)
    phone = Column(String)
    linkedin_url = Column(String)
    photo_url = Column(String)
    bio = Column(Text)

    # JSON stored as text (frontend parses)
    projects = Column(Text)
    interests = Column(Text)
    direct_reports = Column(Text)
    mathco_linkedin_connects = Column(Text)
    mutual_connections = Column(Text)
    lever_for_reachout = Column(Text)

    last_contact = Column(DateTime)
    next_follow_up = Column(DateTime)

    # FIXED name
    relationship_status = Column(String)

    account_name = Column(String)
    client_name = Column(String)
    subsidiary_vertical = Column(String)
    working_group = Column(String)
    business_unit = Column(String)
    business_group = Column(String)
    business_segment = Column(String)
    business_functions = Column(String)
    service_line = Column(String)

    lead_priority = Column(String)
    introduction_path = Column(String)
    pursued_in_past = Column(Boolean)
    background_context = Column(Text)
    who_will_reach_out = Column(String)
    lead_status = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)

    # RELATIONSHIPS
    owner = relationship("User", back_populates="stakeholders")
    activities = relationship("OutreachActivity", back_populates="stakeholder")
    case_studies = relationship("CaseStudy", back_populates="stakeholder", cascade="all, delete")


class OutreachActivity(Base):
    __tablename__ = "activities"

    id = Column(String, primary_key=True)
    stakeholder_id = Column(String, ForeignKey("stakeholders.id"))
    date = Column(DateTime)
    type = Column(String)
    subject = Column(String)
    outcome = Column(String)
    notes = Column(Text)
    performed_by = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

    stakeholder = relationship("Stakeholder", back_populates="activities")


class CaseStudy(Base):
    __tablename__ = "case_studies"

    id = Column(String, primary_key=True)
    stakeholder_id = Column(String, ForeignKey("stakeholders.id"), nullable=True)
    title = Column(String)
    industry = Column(String)
    summary = Column(Text)
    outcomes = Column(Text)

    stakeholder = relationship("Stakeholder", back_populates="case_studies")
