import os
from passlib.hash import bcrypt_sha256
from datetime import datetime
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import User, Stakeholder, OutreachActivity, CaseStudy

def safe(value, fallback):
    return value if value is not None else fallback


def seed_database():
    db: Session = SessionLocal()
    print("🌱 Seeding database...")

    # -----------------------------
    # 1. Dummy user
    # -----------------------------
    user = db.query(User).filter(User.email == "demo@stake360.com").first()
    if not user:
        user = User(
            email="demo@stake360.com",
            password="Demo@123",
            name="Demo User"
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    print(f"✔ Using user → {user.id}")

    # -----------------------------
    # DEFAULT VALUES for uniformity
    # -----------------------------
    DEFAULTS = {
        "designation": "",
        "designationSeniority": "",
        "department": "",
        "phone": "",
        "bio": "",
        "projects": [],
        "interests": [],
        "directReports": [],
        "reportsTo": "",
        "reportingManagerTitle": "",
        "lastContact": None,
        "nextFollowUp": None,
        "clientName": "",
        "businessGroup": "",
        "businessSegment": "",
        "businessFunctions": "",
        "mathcoLinkedInConnects": [],
        "mutualConnections": [],
        "introductionPath": "",
        "pursuedInPast": False,
        "backgroundContext": "",
        "whoWillReachOut": "",
        "leverForReachout": [],
        "leadStatus": "",
        "contractorCompanies": [],
        "relationship": "cold",
    }

    # -----------------------------
    # 2. Stakeholders    
    mockStakeholders = [
        {
            "id": "1",
            "name": "Adler Deanna",
            "title": "VP Global Business Services",
            "designation": "VP Global Business Services",
            "designationSeniority": "VP",
            "company": "Kellanova",
            "department": "Operations",
            "location": "Jackson, Tennessee, United States",
            "email": "adler.deanna@kellanova.com",
            "phone": "+1 (731) 555-0142",
            "linkedinUrl": "https://linkedin.com/in/adlerdeanna",
            "photoUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
            "bio": "Experienced operations leader with 15+ years in manufacturing and autonomous maintenance. Passionate about operational excellence and continuous improvement.",
            "projects": ["KNA Digital Transformation", "Smart Factory Initiative", "Autonomous Maintenance Rollout"],
            "interests": ["Operational Excellence", "Industry 4.0", "Lean Manufacturing", "Team Development"],
            "reportsTo": "John Renwick",
            "reportingManagerTitle": "Acting SVP, Chief Financial Officer",
            "directReports": ["4", "5"],
            "lastContact": "2025-10-15",
            "nextFollowUp": "2025-10-28",
            "relationship": "warm",
            "accountName": "Kellanova",
            "clientName": "Adler Deanna",
            "subsidiaryVertical": "Manufacturing",
            "workingGroup": "Business",
            "businessUnit": "North America",
            "businessGroup": "Business",
            "businessSegment": "Kellanova",
            "businessFunctions": "Operations",
            "serviceLine": "Digital Transformation",
            "leadPriority": "High",
            "mathcoLinkedInConnects": ["Rahul Sharma", "Priya Patel", "James Chen"],
            "mutualConnections": ["Sarah Johnson", "Mike Thompson", "Lisa Anderson"],
            "introductionPath": "Via Mutual Connection",
            "pursuedInPast": False,
            "backgroundContext": "Strong focus on digital transformation initiatives in manufacturing. Previously worked with competitors on similar projects.",
            "whoWillReachOut": "Srilekha",
            "leverForReachout": ["Industry 4.0 Expertise", "Autonomous Maintenance Success Stories", "ROI Case Studies"],
            "leadStatus": "Qualified",
            "contractorCompanies": [
                {"name": "TechConsult Inc", "count": 3},
                {"name": "Global Solutions LLC", "count": 5},
                {"name": "Innovation Partners", "count": 2}
            ]
        },
        {
            "id": "2",
            "name": "John Renwick",
            "title": "VP of Operations, North America",
            "company": "Kellanova",
            "department": "Operations",
            "location": "Battle Creek, Michigan, United States",
            "email": "john.renwick@kellanova.com",
            "phone": "+1 (269) 555-0198",
            "linkedinUrl": "https://linkedin.com/in/johnrenwick",
            "photoUrl": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
            "bio": "Strategic operations executive focused on driving efficiency and innovation across North American manufacturing facilities.",
            "projects": ["Regional Operations Strategy", "Cost Optimization Program", "Sustainability Initiative"],
            "interests": ["Supply Chain", "Sustainability", "Digital Innovation", "Leadership"],
            "reportsTo": "3",
            "directReports": ["1", "6"],
            "lastContact": "2025-09-22",
            "nextFollowUp": "2025-11-05",
            "relationship": "hot",
            "accountName": "Kellanova",
            "subsidiaryVertical": "Manufacturing",
            "workingGroup": "Leadership",
            "businessUnit": "North America",
            "serviceLine": "Strategic Consulting"
        },
        {
            "id": "3",
            "name": "Steve Cahillane",
            "title": "CEO",
            "company": "Kellanova",
            "department": "Executive",
            "location": "Chicago, Illinois, United States",
            "email": "steve.cahillane@kellanova.com",
            "linkedinUrl": "https://linkedin.com/in/stevecahillane",
            "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
            "bio": "Chief Executive Officer leading Kellanova's global strategy and transformation initiatives.",
            "projects": ["Global Growth Strategy", "Digital Enterprise Transformation"],
            "interests": ["Business Strategy", "Innovation", "Market Expansion"],
            "directReports": ["2", "7", "8"],
            "lastContact": "2025-08-10",
            "relationship": "cold",
            "accountName": "Kellanova",
            "subsidiaryVertical": "Executive",
            "workingGroup": "C-Suite",
            "businessUnit": "Global",
            "serviceLine": "Executive Advisory"
        },
        {
            "id": "4",
            "name": "Maria Rodriguez",
            "title": "Senior Manager, Maintenance Operations",
            "company": "Kellanova",
            "department": "Operations",
            "location": "Memphis, Tennessee, United States",
            "email": "maria.rodriguez@kellanova.com",
            "phone": "+1 (901) 555-0176",
            "linkedinUrl": "https://linkedin.com/in/mariarodriguez",
            "photoUrl": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
            "bio": "Maintenance operations specialist driving reliability and efficiency improvements.",
            "projects": ["Predictive Maintenance Program", "Equipment Optimization"],
            "interests": ["Reliability Engineering", "Data Analytics", "Process Improvement"],
            "reportsTo": "1",
            "directReports": [],
            "lastContact": "2025-10-18",
            "nextFollowUp": "2025-10-30",
            "relationship": "warm",
            "accountName": "Kellanova",
            "subsidiaryVertical": "Manufacturing",
            "workingGroup": "Operations",
            "businessUnit": "North America",
            "serviceLine": "Operations Excellence"
        },
        {
            "id": "5",
            "name": "David Chen",
            "title": "Manager, Production Systems",
            "company": "Kellanova",
            "department": "Operations",
            "location": "Rossville, Tennessee, United States",
            "email": "david.chen@kellanova.com",
            "phone": "+1 (901) 555-0143",
            "linkedinUrl": "https://linkedin.com/in/davidchen",
            "photoUrl": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
            "bio": "Production systems expert focused on automation and digital manufacturing solutions.",
            "projects": ["IoT Implementation", "Production Analytics Dashboard"],
            "interests": ["Industry 4.0", "IoT", "Automation", "Data Science"],
            "reportsTo": "1",
            "directReports": [],
            "lastContact": "2025-10-10",
            "nextFollowUp": "2025-10-25",
            "relationship": "hot",
            "accountName": "Kellanova",
            "subsidiaryVertical": "Manufacturing",
            "workingGroup": "Technology",
            "businessUnit": "North America",
            "serviceLine": "Digital Solutions"
        },
        {
            "id": "6",
            "name": "Sarah Thompson",
            "title": "Director, Quality Assurance",
            "company": "Kellanova",
            "department": "Quality",
            "location": "Battle Creek, Michigan, United States",
            "email": "sarah.thompson@kellanova.com",
            "phone": "+1 (269) 555-0187",
            "linkedinUrl": "https://linkedin.com/in/sarahthompson",
            "photoUrl": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
            "bio": "Quality assurance leader ensuring product excellence and regulatory compliance.",
            "projects": ["Quality Management System Upgrade", "Supplier Quality Program"],
            "interests": ["Quality Management", "Six Sigma", "Compliance", "Risk Management"],
            "reportsTo": "2",
            "directReports": [],
            "lastContact": "2025-09-30",
            "nextFollowUp": "2025-11-15",
            "relationship": "warm",
            "accountName": "Kellanova",
            "subsidiaryVertical": "Quality",
            "workingGroup": "Quality & Compliance",
            "businessUnit": "North America",
            "serviceLine": "Quality Excellence"
        },
        {
            "id": "7",
            "name": "Michael Foster",
            "title": "CFO",
            "company": "Kellanova",
            "department": "Finance",
            "location": "Chicago, Illinois, United States",
            "email": "michael.foster@kellanova.com",
            "linkedinUrl": "https://linkedin.com/in/michaelfoster",
            "photoUrl": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
            "bio": "Chief Financial Officer overseeing financial strategy and operations.",
            "projects": ["Financial Transformation", "Cost Management Initiative"],
            "interests": ["Financial Strategy", "M&A", "Risk Management"],
            "reportsTo": "3",
            "directReports": [],
            "relationship": "cold",
            "accountName": "Kellanova",
            "subsidiaryVertical": "Finance",
            "workingGroup": "C-Suite",
            "businessUnit": "Global",
            "serviceLine": "Financial Advisory"
        },
        {
            "id": "8",
            "name": "Jennifer Martinez",
            "title": "CIO",
            "company": "Kellanova",
            "department": "IT",
            "location": "Chicago, Illinois, United States",
            "email": "jennifer.martinez@kellanova.com",
            "linkedinUrl": "https://linkedin.com/in/jennifermartinez",
            "photoUrl": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
            "bio": "Chief Information Officer driving digital transformation and IT strategy.",
            "projects": ["Enterprise Cloud Migration", "Cybersecurity Enhancement", "Data Platform Modernization"],
            "interests": ["Digital Transformation", "Cloud Computing", "Cybersecurity", "AI/ML"],
            "reportsTo": "3",
            "directReports": [],
            "lastContact": "2025-10-01",
            "nextFollowUp": "2025-11-10",
            "relationship": "warm",
            "accountName": "Kellanova",
            "subsidiaryVertical": "Technology",
            "workingGroup": "C-Suite",
            "businessUnit": "Global",
            "serviceLine": "Technology Consulting"
        }
    ]


    mockOutreachActivities = [
        {
            "id": "1",
            "stakeholderId": "1",
            "date": "2025-10-15",
            "type": "email",
            "subject": "Following up on Autonomous Maintenance Discussion",
            "outcome": "positive",
            "notes": "Adler expressed strong interest in our IoT-enabled maintenance platform. Requested a demo for her team.",
            "performedBy": "Shubham"
        },
        {
            "id": "2",
            "stakeholderId": "1",
            "date": "2025-09-28",
            "type": "linkedin",
            "outcome": "neutral",
            "notes": "Connected on LinkedIn, sent personalized connection request mentioning our mutual interest in operational excellence.",
            "performedBy": "Shubham"
        },
        {
            "id": "3",
            "stakeholderId": "1",
            "date": "2025-09-15",
            "type": "meeting",
            "subject": "Initial Discovery Call",
            "outcome": "positive",
            "notes": "30-minute discovery call. Discussed current pain points with maintenance tracking and scheduling. Identified opportunity for predictive maintenance solution.",
            "performedBy": "Sarah Johnson (Client Partner)"
        },
        {
            "id": "4",
            "stakeholderId": "2",
            "date": "2025-09-22",
            "type": "call",
            "subject": "VP Operations Check-in",
            "outcome": "positive",
            "notes": "John is interested in region-wide implementation if pilot with Adler's team is successful. Budget allocated for Q1 2026.",
            "performedBy": "Sarah Johnson (Client Partner)"
        },
        {
            "id": "5",
            "stakeholderId": "5",
            "date": "2025-10-10",
            "type": "email",
            "subject": "IoT Platform Demo Invitation",
            "outcome": "positive",
            "notes": "David loved the demo and is championing our solution internally. He's setting up meetings with other plant managers.",
            "performedBy": "Shubham"
        }
    ]

    mockCaseStudies = [
        {
            "id": "1",
            "title": "Global Food Manufacturer Reduces Downtime by 40%",
            "industry": "Food & Beverage Manufacturing",
            "summary": "Implemented predictive maintenance platform across 15 manufacturing facilities, resulting in significant downtime reduction and cost savings.",
            "outcomes": [
                "40% reduction in unplanned downtime",
                "$2.3M annual cost savings",
                "25% improvement in OEE",
                "ROI achieved in 8 months"
            ]
        },
        {
            "id": "2",
            "title": "CPG Leader Transforms Maintenance Operations",
            "industry": "Consumer Packaged Goods",
            "summary": "Digital transformation of maintenance operations using IoT sensors and AI-powered analytics to optimize maintenance scheduling.",
            "outcomes": [
                "50% reduction in maintenance costs",
                "30% increase in asset lifespan",
                "Real-time visibility across all facilities",
                "Improved team productivity by 35%"
            ]
        },
        {
            "id": "3",
            "title": "Manufacturing Excellence Through Digital Innovation",
            "industry": "Manufacturing",
            "summary": "End-to-end digital manufacturing platform implementation enabling data-driven decision making and operational excellence.",
            "outcomes": [
                "45% faster issue resolution",
                "60% reduction in manual reporting",
                "Connected 500+ pieces of equipment",
                "Enhanced collaboration across 20 sites"
            ]
        },
        {
            "id": "4",
            "title": "Automotive Supplier Achieves Zero Defects",
            "industry": "Automotive Manufacturing",
            "summary": "Quality management system overhaul with real-time defect tracking and automated quality control processes.",
            "outcomes": [
                "99.8% quality rate achieved",
                "70% reduction in quality incidents",
                "$1.8M in warranty cost savings",
                "Supplier rating improved to Tier 1"
            ]
        },
        {
            "id": "5",
            "title": "Pharmaceutical Company Optimizes Supply Chain",
            "industry": "Pharmaceuticals",
            "summary": "AI-driven supply chain optimization platform ensuring regulatory compliance and inventory efficiency.",
            "outcomes": [
                "35% reduction in inventory costs",
                "100% regulatory compliance maintained",
                "50% faster order fulfillment",
                "Real-time demand forecasting accuracy: 95%"
            ]
        },
        {
            "id": "6",
            "title": "Electronics Manufacturer Scales Production 3x",
            "industry": "Electronics",
            "summary": "Smart factory transformation enabling rapid scaling while maintaining quality and efficiency standards.",
            "outcomes": [
                "300% production capacity increase",
                "20% reduction in production costs",
                "Automated quality control at every stage",
                "Time-to-market reduced by 40%"
            ]
        },
        {
            "id": "7",
            "title": "Food Processing Leader Ensures Safety & Compliance",
            "industry": "Food Processing",
            "summary": "Comprehensive safety and compliance platform with real-time monitoring and automated reporting.",
            "outcomes": [
                "Zero safety incidents in 18 months",
                "100% audit compliance score",
                "90% reduction in manual documentation",
                "Real-time traceability across supply chain"
            ]
        },
        {
            "id": "8",
            "title": "Chemical Plant Optimizes Energy Consumption",
            "industry": "Chemical Manufacturing",
            "summary": "Energy management system with IoT sensors and ML algorithms to optimize resource usage and reduce carbon footprint.",
            "outcomes": [
                "28% reduction in energy costs",
                "35% decrease in carbon emissions",
                "$3.5M annual savings achieved",
                "Sustainability goals exceeded by 150%"
            ]
        }
    ]

    # -----------------------------




    for s in mockStakeholders:

        exists = db.query(Stakeholder).filter(Stakeholder.id == s["id"]).first()
        if exists:
            print(f"⚠ Stakeholder {s['id']} exists, skipping")
            continue

        # Normalize with defaults (THIS FIXES YOUR FRONTEND BREAKS)
        normalized = {
            key: safe(s.get(key), DEFAULTS.get(key, None))
            for key in DEFAULTS
        }

        stakeholder = Stakeholder(
            id=s["id"],
            owner_id=user.id,
            name=s["name"],
            title=s.get("title", ""),
            designation=normalized["designation"],
            designation_seniority=normalized["designationSeniority"],
            company=s.get("company", ""),
            department=normalized["department"],
            location=s.get("location", ""),
            email=s.get("email", ""),
            phone=normalized["phone"],
            linkedin_url=s.get("linkedinUrl", ""),
            photo_url=s.get("photoUrl", ""),
            bio=normalized["bio"],
            account_name=s.get("accountName", ""),
            subsidiary_vertical=s.get("subsidiaryVertical", ""),
            working_group=s.get("workingGroup", ""),
            business_unit=s.get("businessUnit", ""),
            business_group=normalized["businessGroup"],
            business_segment=normalized["businessSegment"],
            business_functions=normalized["businessFunctions"],
            service_line=s.get("serviceLine", ""),

            relationship=normalized["relationship"],
            lead_priority=s.get("leadPriority", ""),

            last_contact=datetime.fromisoformat(s["lastContact"]) if s.get("lastContact") else None,
            next_follow_up=datetime.fromisoformat(s["nextFollowUp"]) if s.get("nextFollowUp") else None,

            projects=normalized["projects"],
            interests=normalized["interests"],
            reports_to=normalized["reportsTo"],
            reporting_manager_title=normalized["reportingManagerTitle"],
            direct_reports=normalized["directReports"],

            mathco_linkedin_connects=normalized["mathcoLinkedInConnects"],
            mutual_connections=normalized["mutualConnections"],
            introduction_path=normalized["introductionPath"],
            pursued_in_past=normalized["pursuedInPast"],
            background_context=normalized["backgroundContext"],
            who_will_reach_out=normalized["whoWillReachOut"],
            lever_for_reachout=normalized["leverForReachout"],
        )

        db.add(stakeholder)
        print(f"✔ Added stakeholder → {s['name']}")

    db.commit()

    # -----------------------------
    # 3. Outreach
    # -----------------------------

    for o in mockOutreachActivities:
        exists = db.query(OutreachActivity).filter(OutreachActivity.id == o["id"]).first()
        if exists:
            continue

        outreach = OutreachActivity(
            id=o["id"],
            stakeholder_id=o["stakeholderId"],
            date=datetime.fromisoformat(o["date"]),
            type=o["type"],
            subject=o.get("subject", ""),
            outcome=o["outcome"],
            notes=o.get("notes", ""),
            performed_by=o["performedBy"],
        )
        db.add(outreach)

    db.commit()

    # -----------------------------
    # 4. Case Studies
    # -----------------------------

    for c in mockCaseStudies:
        exists = db.query(CaseStudy).filter(CaseStudy.id == c["id"]).first()
        if exists:
            continue

        case = CaseStudy(
            id=c["id"],
            title=c["title"],
            industry=c["industry"],
            summary=c["summary"],
            outcomes=c["outcomes"]
        )
        db.add(case)

    db.commit()

    print("🎉 Seeding complete")

    
if __name__ == "__main__":
    seed_database()
