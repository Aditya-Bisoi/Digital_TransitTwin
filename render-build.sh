#!/usr/bin/env bash
set -e

echo "=== 1. Building React Frontend (if npm available) ==="
if command -v npm &> /dev/null; then
    echo "npm detected. Building frontend..."
    cd frontend
    npm install
    npm run build
    cd ..
else
    echo "npm not found in Python container. Using pre-built frontend distribution."
fi

echo "=== 2. Installing Backend Python Dependencies ==="
cd backend
python -m pip install --upgrade pip
pip install -r requirements.txt

echo "=== 3. Database Migrations ==="
python manage.py migrate --noinput

echo "=== 4. Collecting Static Files ==="
python manage.py collectstatic --noinput

echo "=== 5. Setting up Database Cache Table ==="
python manage.py createcachetable || true

echo "=== 6. Seeding Bhubaneswar Transit Network ==="
python manage.py seed_real_bhubaneswar --fallback-only --skip-osrm || true

echo "=== Build Completed Successfully! ==="
