#!/usr/bin/env bash
set -e

echo "=== 1. Building React Frontend ==="
cd frontend
npm install
npm run build
cd ..

echo "=== 2. Installing Backend Python Dependencies ==="
cd backend
python -m pip install --upgrade pip
pip install -r requirements.txt

echo "=== 3. Database Migrations ==="
python manage.py migrate --noinput

echo "=== 4. Collecting Static Files ==="
python manage.py collectstatic --noinput

echo "=== 5. Setting up Cache ==="
python manage.py createcachetable || true

echo "=== Build Completed Successfully! ==="
