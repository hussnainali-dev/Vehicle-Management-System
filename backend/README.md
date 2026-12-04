# PakClassified Django backend

This bundle contains the Django REST API with Swagger/OpenAPI. It excludes the local virtual environment, IDE metadata, and SQLite database; the database is created by migrations.

## Run in Visual Studio / PowerShell

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py seed_data
python manage.py runserver
```

Swagger UI: http://127.0.0.1:8000/api/docs/  
OpenAPI schema: http://127.0.0.1:8000/api/schema/  
Django admin: http://127.0.0.1:8000/admin/

SQLite is used by default at `db.sqlite3`. `seed_data` adds the sample listings, categories, and roles.

Routes include `/api/auth/login/`, `/api/auth/register/`, `/api/users/me/`, `/api/vehicles/`,
`/api/vehicle-models/`, `/api/manufacturers/`, `/api/cities/`, `/api/categories/`, and `/api/inquiries/`.
The API uses DRF token authentication; in Swagger's Authorize dialog use `Token <token>`.

CORS allows `http://localhost:4200` by default. Configure `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, `DJANGO_DEBUG`, and `CORS_ALLOWED_ORIGINS` before deployment. Do not use the development secret or Django's development server in production.
