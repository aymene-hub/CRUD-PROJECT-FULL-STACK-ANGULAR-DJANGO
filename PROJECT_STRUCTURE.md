# Project Structure & Architecture

## Directory Tree

```
Django/
├── README.md                          # Main documentation
├── QUICK_START.md                     # 5-minute setup guide
├── PROJECT_STRUCTURE.md               # This file
│
├── producet_web/                      # FRONTEND (Angular)
│   ├── angular.json                   # Angular CLI config
│   ├── package.json                   # npm dependencies
│   ├── tsconfig.json                  # TypeScript config
│   ├── README.md
│   │
│   ├── src/
│   │   ├── index.html                 # Entry HTML
│   │   ├── main.ts                    # Bootstrap
│   │   ├── styles.css                 # Global styles
│   │   ├── material-theme.scss        # Material theme
│   │   ├── proxy.config.json          # API proxy config
│   │   │
│   │   └── app/
│   │       ├── app.ts                 # Root component
│   │       ├── app.html               # Root template
│   │       ├── app.css                # Root styles
│   │       ├── app.routes.ts          # Route definitions
│   │       ├── app.config.ts          # App config
│   │       │
│   │       └── products/
│   │           ├── product.ts         # API Service
│   │           ├── products-module.ts # Feature module
│   │           │
│   │           └── home/
│   │               ├── home.ts        # Main component (TypeScript)
│   │               ├── home.html      # Template (HTML)
│   │               └── home.css       # Styles (CSS)
│   │
│   ├── public/
│   │   └── favicon.ico
│   │
│   └── environments/
│       ├── environment.ts             # Prod config
│       └── environment.development.ts # Dev config
│
├── product_service/                   # BACKEND (Django)
│   ├── manage.py                      # Django CLI
│   ├── db.sqlite3                     # Database
│   │
│   ├── product_service/               # Main project settings
│   │   ├── __init__.py
│   │   ├── settings.py                # Django settings
│   │   ├── urls.py                    # Root URL config
│   │   ├── wsgi.py                    # Production server
│   │   └── asgi.py                    # Async server
│   │
│   └── api/                           # Main app (REST API)
│       ├── __init__.py
│       ├── apps.py                    # App config
│       ├── models.py                  # Database models
│       ├── views.py                   # API endpoints
│       ├── serializers.py             # Data validation
│       ├── URLS.py                    # API routes
│       ├── admin.py                   # Admin interface
│       ├── tests.py                   # Unit tests
│       │
│       ├── migrations/                # Database migrations
│       │   ├── __init__.py
│       │   └── 0001_initial.py
│       │
│       └── __pycache__/               # Compiled Python
│
└── [Documentation Files]
    ├── README.md                      # Project overview
    ├── QUICK_START.md                 # Getting started
    └── PROJECT_STRUCTURE.md           # This file
```

---

## Component Architecture

### Frontend Components

```
App (Root)
│
└── Home (Products Container)
    ├── Product Form
    │   ├── Name Input
    │   ├── Description Input
    │   ├── Price Input
    │   └── Brand Input
    │
    └── Products Table
        ├── Columns: ID, Name, Description, Price, Brand
        └── Actions: Edit, Delete
```

### Services

**ProductService** (`product.ts`)
- Communicates with Django REST API
- Methods:
  - `getProducts()` - Fetch all
  - `createProducts(data)` - Create
  - `editProduct(data)` - Update
  - `deleteProduct(id)` - Delete

---

## Technology Stack

### Frontend
| Tech | Version | Purpose |
|------|---------|---------|
| Angular | 16+ | UI framework |
| TypeScript | 4.8+ | Type safety |
| Angular Material | Latest | UI components |
| RxJS | 7+ | Async handling |
| HTML5 | Latest | Markup |
| CSS3 | Latest | Styling |

### Backend
| Tech | Version | Purpose |
|------|---------|---------|
| Django | 3.2+ | Web framework |
| Django REST Framework | Latest | REST API |
| SQLite | Latest | Database |
| Python | 3.8+ | Language |

---

## Data Models

### Product (Database)
```typescript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  brand: string;
}
```

---

## API Endpoints

### Base URL
Development: `http://localhost:8000/api/`

### Products Resource
```
GET    /api/products/              → List all
POST   /api/products/              → Create
GET    /api/products/{id}/         → Get one
PUT    /api/products/{id}/         → Update
DELETE /api/products/{id}/         → Delete
```

### Request/Response Format
**Request**:
```json
{
  "name": "Laptop",
  "description": "Gaming laptop",
  "price": "999.99",
  "brand": "Dell"
}
```

**Response**:
```json
{
  "id": 1,
  "name": "Laptop",
  "description": "Gaming laptop",
  "price": "999.99",
  "brand": "Dell"
}
```

---

## Startup Flow

### 1. Django Backend Initialization
```
manage.py runserver
  ↓
Load settings.py (database, apps, CORS)
  ↓
Connect to SQLite (db.sqlite3)
  ↓
Initialize ProductViewSet routes
  ↓
Server ready on port 8000
```

### 2. Angular Frontend Initialization
```
npm start
  ↓
Webpack build
  ↓
Load main.ts
  ↓
Bootstrap app (app.ts)
  ↓
Load routes
  ↓
Render Home component
  ↓
ProductService calls /api/products/
  ↓
Display products in table
```

---

## Data Flow

### Get Products
```
User opens page
  ↓
Home component ngAfterViewInit()
  ↓
ProductService.getProducts()
  ↓
HTTP GET /api/products/
  ↓
Django returns JSON array
  ↓
Set dataSource in MatTableDataSource
  ↓
Table renders
```

### Create Product
```
User fills form + clicks Add
  ↓
addProduct() method
  ↓
ProductService.createProducts(prod)
  ↓
HTTP POST /api/products/
  ↓
Django creates Product in DB
  ↓
Return new product with ID
  ↓
Reload products list
  ↓
Add success notification
  ↓
Clear form
```

### Edit Product
```
User clicks Edit button
  ↓
editProduct(product) method
  ↓
Populate form with product data
  ↓
User modifies fields
  ↓
User clicks Add
  ↓
addProduct() detects ID !== 0
  ↓
ProductService.editProduct(prod)
  ↓
HTTP PUT /api/products/{id}/
  ↓
Django updates Product in DB
  ↓
Reload products list
  ↓
Update success notification
  ↓
Clear form
```

### Delete Product
```
User clicks Delete button
  ↓
Confirmation dialog
  ↓
User confirms
  ↓
deleteProduct(id) method
  ↓
ProductService.deleteProduct(id)
  ↓
HTTP DELETE /api/products/{id}/
  ↓
Django deletes Product from DB
  ↓
Reload products list
  ↓
Delete success notification
```

---

## Configuration Files

### Frontend Config
- **angular.json** - Build, serve, test config
- **tsconfig.json** - TypeScript compiler options
- **package.json** - Dependencies and scripts
- **proxy.config.json** - Dev server API proxy

### Backend Config
- **settings.py** - Django settings (database, apps, security)
- **urls.py** - Root URL routing
- **wsgi.py** - Production server gateway
- **asgi.py** - Async server gateway

---

## File Naming Conventions

### TypeScript/JavaScript
- Components: `*.ts`
- Templates: `*.html`
- Styles: `*.css`, `*.scss`
- Services: `service.ts`

### Python/Django
- Models: `models.py`
- Views: `views.py`
- Serializers: `serializers.py`
- URLs: `urls.py` or `URLS.py`
- Tests: `tests.py`

---

## Key Features by File

| File | Key Features |
|------|------|
| home.ts | CRUD operations, table data, form state |
| product.ts | HTTP client wrapper, Observable streams |
| models.py | Product database schema, Meta config |
| views.py | REST endpoints, automatic CRUD |
| serializers.py | Data validation, JSON serialization |
| home.html | Material form, Material table |
| settings.py | Database, apps, middleware, CORS |

---

## Environment Setup

### Development
- Angular dev server: `ng serve`
- Django dev server: `manage.py runserver`
- Database: SQLite (file-based)
- CORS: Enabled for localhost

### Production
- Angular: `npm run build` → dist folder
- Django: Gunicorn + Nginx
- Database: PostgreSQL recommended
- CORS: Specific domains

---

## Testing

### Frontend
```bash
ng test
ng test --code-coverage
```

### Backend
```bash
python manage.py test
```

---

## Dependencies

### Frontend (npm)
- @angular/core
- @angular/material
- @angular/forms
- rxjs
- tslib

### Backend (pip)
- Django
- djangorestframework
- django-cors-headers

---

## Module/App Structure

### Angular Modules
- **AppModule** (if using) or standalone
- **ProductsModule** (feature)

### Django Apps
- **api** - REST API for products

---

## Entry Points

- **Frontend**: `main.ts` → `app.ts` → `home.ts`
- **Backend**: `manage.py` → `settings.py` → `urls.py` → `views.py`

---

## Common File Modifications

When adding features, modify:
1. **Backend**: models.py → views.py → URLS.py
2. **Frontend**: product.ts → home.ts → home.html
3. **Database**: Create migration → Run migration

---

## Next Steps

See [README.md](README.md) for full documentation and deployment guide.
