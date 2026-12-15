# JewelKart Deployment Guide

## 1. Local Development (SQLite Fallback)
```powershell
# Backend
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Frontend
cd frontend
npm install
npm run dev
```

## 2. MySQL 8.0 Setup
Create the database and load schema:
```sql
SOURCE database/schema.sql;
SOURCE database/seed.sql;
```
Set `DATABASE_URL=mysql+pymysql://jewelkart:jewelkart123@localhost:3306/jewelkart` in `.env`.

## 3. Razorpay Configuration
1. Create a Razorpay account and generate Test/Live API Keys.
2. Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in `.env`.
3. If omitted, JewelKart automatically uses Razorpay Demo Mode so checkout can still be tested end-to-end.

## 4. Docker Compose
```bash
docker-compose up --build -d
```
- Frontend: http://localhost:3000
- Backend Swagger Docs: http://localhost:8000/docs
