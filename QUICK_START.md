# Quick Start Guide

Get the project running in 5 minutes.

## Prerequisites

- **Node.js 16+** - Download from nodejs.org
- **Python 3.8+** - Download from python.org
- **Git** (optional) - For cloning the repo

## Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend directory
cd product_service

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install django djangorestframework django-cors-headers

# Run migrations (creates database)
python manage.py migrate

# Start backend server
python manage.py runserver 8000
```

✅ Backend ready at: **http://localhost:8000**

## Step 2: Frontend Setup (2 minutes)

Open a new terminal and run:

```bash
# Navigate to frontend directory
cd producet_web

# Install dependencies
npm install

# Start development server
npm start
```

✅ Frontend ready at: **http://localhost:4200**

## Step 3: Test It Out (1 minute)

1. Open http://localhost:4200 in browser
2. Fill in the product form:
   - Name: "Test Product"
   - Description: "Test Description"
   - Price: "99.99"
   - Brand: "TestBrand"
3. Click "Add" button
4. Product appears in table ✅

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Port 8000 already in use** | `python manage.py runserver 8001` |
| **Port 4200 already in use** | `ng serve --port 4201` |
| **Module not found (backend)** | Run `pip install django djangorestframework` |
| **Module not found (frontend)** | Run `npm install` again |
| **No products showing** | Ensure backend is running on port 8000 |
| **CORS errors** | Check CORS is enabled in Django settings |

## Basic Commands

### Backend
```bash
# Run tests
python manage.py test

# Create superuser for admin
python manage.py createsuperuser

# Access Django admin
# Go to: http://localhost:8000/admin
```

### Frontend
```bash
# Build for production
npm run build

# Run tests
npm test

# Run linting
ng lint
```

## API Testing

Test the API with curl:

```bash
# Get all products
curl http://localhost:8000/api/products/

# Create product
curl -X POST http://localhost:8000/api/products/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","description":"Desc","price":"99.99","brand":"Brand"}'

# Get specific product
curl http://localhost:8000/api/products/1/

# Update product
curl -X PUT http://localhost:8000/api/products/1/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated","description":"Updated Desc","price":"199.99","brand":"Brand"}'

# Delete product
curl -X DELETE http://localhost:8000/api/products/1/
```

## Next Steps

- Read [README.md](README.md) for full documentation
- Check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for detailed architecture
- Explore the code in `/src` and `/api` directories
- Deploy to production (see README.md)

---

**Done!** You now have a working full-stack application.
