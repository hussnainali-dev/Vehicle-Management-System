# PakClassified - Vehicle Management System (Angular + Django)

## Backend (Django REST)
    cd backend
    python -m venv venv && venv\Scripts\activate      (Linux/Mac: source venv/bin/activate)
    pip install -r requirements.txt
    python manage.py add_migration InitialCreate      # like EF: Add-Migration InitialCreate
    python manage.py update_database --seed           # like EF: Update-Database (+ sample data)
    python manage.py runserver                        # http://localhost:8000  (admin: admin / Admin@123)

## Frontend (Angular 18)
    cd frontend
    npm install
    npm start                                         # http://localhost:4200 (proxies /api to Django)

SQLite is used by default at `backend/db.sqlite3`. To use MySQL or PostgreSQL, configure `DATABASES` in
`backend/config/settings.py`, install that database's Django driver, and run the migrations.

## Main API
POST /api/auth/register/ | POST /api/auth/login/ | GET/POST /api/vehicles/?q=&manufacturer=&city=&min_price=&max_price=
GET /api/manufacturers/ | GET /api/cities/ | /api/vehicle-models/ | /api/inquiries/ | /admin/

Vehicle listings are submitted as pending and can be approved or rejected from the admin dashboard.
