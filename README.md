# Product Management System

A full-stack web application for managing product inventory with Angular frontend and Django REST backend.

## 📋 Project Overview

This system allows users to:
- View all products in a table
- Create new products
- Edit existing products  
- Delete products

**Architecture**: Angular frontend + Django REST API + SQLite database

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+

### Backend Setup
```bash
cd product_service
python -m venv venv
source venv/bin/activate          # macOS/Linux
# OR
venv\Scripts\activate             # Windows

pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver 8000
```

Backend: http://localhost:8000

### Frontend Setup
```bash
cd producet_web
npm install
npm start
```

Frontend: http://localhost:4200

---

## 📁 Project Structure

```
Project/
├── producet_web/              # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── app.ts         # Root component
│   │   │   └── products/
│   │   │       ├── product.ts # API service
│   │   │       └── home/      # Main product management page
│   │   └── main.ts
│   └── package.json
│
├── product_service/           # Django Backend
│   ├── api/
│   │   ├── models.py          # Product model
│   │   ├── views.py           # REST endpoints
│   │   ├── serializers.py     # Data validation
│   │   └── URLS.py            # URL routing
│   ├── manage.py
│   └── db.sqlite3
│
└── Documentation files
    ├── README.md
    └── ...
```

---

## 🎨 Frontend (Angular)

**Main Component**: `Home` - Product management interface
- Displays products in Material table
- Form to create/edit products
- Delete with confirmation

**Service**: `ProductService` - API communication
- `getProducts()` - Fetch all products
- `createProducts(data)` - Create new product
- `editProduct(data)` - Update product
- `deleteProduct(id)` - Delete product

**Technologies**: Angular 16+, Angular Material, RxJS, TypeScript

---

## 🔙 Backend (Django)

**Model**: `Product` - Database schema
- id, name, description, price, brand

**ViewSet**: `ProductViewSet` - REST API endpoints
- Automatic CRUD operations

**Serializer**: `ProductSerializer` - Data validation

**Technologies**: Django 3.2+, Django REST Framework, SQLite

---

## 📡 API Endpoints

Base URL: `/api/`

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/products/` | List all products |
| POST | `/api/products/` | Create product |
| GET | `/api/products/{id}/` | Get product |
| PUT | `/api/products/{id}/` | Update product |
| DELETE | `/api/products/{id}/` | Delete product |

### Example: Create Product
```bash
curl -X POST http://localhost:8000/api/products/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "description": "Gaming laptop",
    "price": "999.99",
    "brand": "Dell"
  }'
```

---

## 🔄 How It Works

### Creating a Product
1. User fills form → clicks "Add"
2. Service sends POST request
3. Django creates product
4. Page reloads, shows new product in table

### Editing a Product
1. User clicks Edit button
2. Form populates with product data
3. User modifies fields → clicks "Add"
4. Service sends PUT request
5. Django updates product
6. Page reloads

### Deleting a Product
1. User clicks Delete button
2. Confirmation dialog appears
3. User confirms
4. Service sends DELETE request
5. Product removed from database
6. Page reloads

---

## 🛠️ Technologies Used

**Frontend Stack:**
- Angular 16+ (Standalone Components)
- Angular Material (UI)
- TypeScript
- RxJS (Async)
- FormsModule (Two-way binding)

**Backend Stack:**
- Django 3.2+
- Django REST Framework
- Python 3.8+
- SQLite

---

## 📝 Environment Configuration

**Frontend**: `src/environments/environment.development.ts`
```typescript
export const environment = {
  apiUrl: 'http://localhost:8000'
};
```

---

## ✨ Features

✅ Modern Material Design UI
✅ Real-time product table
✅ Create/Edit/Delete operations
✅ Two-way data binding
✅ REST API endpoints
✅ Form validation (backend)
✅ Responsive design

---

## 🐛 Common Issues

**"Can't connect to backend"**
- Ensure backend is running on port 8000
- Check API URL in environment config
- Check browser console for errors

**"No products displaying"**
- Check if Django server is running
- Verify database has products
- Check Network tab in DevTools

**"Port already in use"**
```bash
# Use different port
python manage.py runserver 8001
ng serve --port 4201
```

---

## 🚀 Deployment

### Frontend Production Build
```bash
cd producet_web
npm run build
# Output: dist/producet_web/
```

Deploy to: Netlify, Vercel, GitHub Pages, or AWS

### Backend Deployment
```bash
# Prepare for production
python manage.py collectstatic --noinput
# Use Gunicorn + Nginx
# Configure PostgreSQL for database
```

Deploy to: Heroku, AWS, DigitalOcean, etc.

---

## 📚 Project Files

- **Frontend Components**: `producet_web/src/app/`
- **Backend API**: `product_service/api/`
- **Database**: `product_service/db.sqlite3`
- **Configuration**: `producet_web/angular.json`, `product_service/settings.py`

---

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

---

## 📄 License

This project is open source.

---

## 📞 Support

For issues or questions, check:
- Browser DevTools (F12)
- Django console output
- Network requests in DevTools

---

**Version**: 1.0.0  
**Created**: January 2026  
**Status**: Production Ready
