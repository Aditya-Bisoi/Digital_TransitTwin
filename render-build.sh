#!/usr/bin/env bash
# Exit on error
set -o errexit

echo "=== 1. Building Frontend (Vite) ==="
cd frontend
npm install
npm run build
cd ..

echo "=== 2. Installing Python Dependencies ==="
cd backend
python -m pip install --upgrade pip
pip install -r requirements.txt

echo "=== 3. Running Database Migrations ==="
python manage.py migrate --noinput

echo "=== 4. Collecting Static Files ==="
python manage.py collectstatic --noinput

echo "=== 5. Creating Cache Table ==="
python manage.py createcachetable || true

echo "=== Build Completed Successfully! ==="
