# seed_employees.py
from app import create_app
from app.extensions import db
from app.models.employee import Employee
from werkzeug.security import generate_password_hash

app = create_app()

employees_data = [
    {"id": "M001", "name": "Manager 1", "role": "Manager", "team": "Management", "email": "manager01@company.com", "password": "password123"},
    {"id": "TL001", "name": "Team Lead 1", "role": "Team Lead", "team": "Branding", "email": "tlead_branding@company.com", "password": "password123"},
    {"id": "TL002", "name": "Team Lead 2", "role": "Team Lead", "team": "Website", "email": "tlead_website@company.com", "password": "password123"},
    {"id": "TL003", "name": "Team Lead 3", "role": "Team Lead", "team": "SEO", "email": "tlead_seo@company.com", "password": "password123"},
    {"id": "TL004", "name": "Team Lead 4", "role": "Team Lead", "team": "Campaign", "email": "tlead_campaign@company.com", "password": "password123"},
]

# Branding 10
for i in range(1, 11):
    employees_data.append({
        "id": f"B{i:03}",
        "name": f"Branding Employee {i}",
        "role": "Employee",
        "team": "Branding",
        "email": f"branding{i:02}@company.com",
        "password": "password123"
    })

# Website 10
for i in range(1, 11):
    employees_data.append({
        "id": f"W{i:03}",
        "name": f"Website Employee {i}",
        "role": "Employee",
        "team": "Website",
        "email": f"website{i:02}@company.com",
        "password": "password123"
    })

# SEO 10
for i in range(1, 11):
    employees_data.append({
        "id": f"S{i:03}",
        "name": f"SEO Employee {i}",
        "role": "Employee",
        "team": "SEO",
        "email": f"seo{i:02}@company.com",
        "password": "password123"
    })

# Campaign 10
for i in range(1, 11):
    employees_data.append({
        "id": f"C{i:03}",
        "name": f"Campaign Employee {i}",
        "role": "Employee",
        "team": "Campaign",
        "email": f"campaign{i:02}@company.com",
        "password": "password123"
    })

with app.app_context():
    print("Ensuring tables exist and seeding employees...")
    db.create_all()  # make sure tables exist

    inserted = 0
    for emp in employees_data:
        # skip if email or id exists
        existing = Employee.query.filter((Employee.email == emp["email"]) | (Employee.id == emp["id"])).first()
        if existing:
            print("Skipping existing:", emp["email"], emp["id"])
            continue

        new_emp = Employee(
            id=emp["id"],
            name=emp["name"],
            role=emp["role"],
            team=emp["team"],
            email=emp["email"],
            password_hash=generate_password_hash(emp["password"])
        )
        db.session.add(new_emp)
        inserted += 1

    db.session.commit()
    print(f"Seeded {inserted} employees.")
