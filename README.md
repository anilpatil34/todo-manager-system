<<<<<<< HEAD
# Todo Manager System

Full-stack todo application with **Django REST Framework** backend and **Next.js** frontend.

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Backend  | Python Django, Django REST Framework    |
| Auth     | JWT (Simple JWT)                        |
| Database | MySQL                                   |
| Frontend | Next.js 14 (App Router), React 18      |
| Styling  | Tailwind CSS                            |
| HTTP     | Axios                                   |

## Project Structure

```
todo-manager-system/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env
│   ├── todo_project/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   └── todos/
│       ├── __init__.py
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       └── admin.py
├── frontend/
│   ├── package.json
│   ├── next.config.mjs
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── jsconfig.json
│   ├── .env.local
│   └── src/
│       ├── app/
│       │   ├── globals.css
│       │   ├── layout.js
│       │   ├── page.js
│       │   ├── login/page.js
│       │   ├── register/page.js
│       │   └── dashboard/page.js
│       └── lib/
│           └── axios.js
├── schema.sql
└── README.md
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- MySQL Server (running)

## Setup Instructions

### 1. MySQL Database

```bash
mysql -u root -p < schema.sql
```

Or manually:

```sql
CREATE DATABASE IF NOT EXISTS todo_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Update .env with your MySQL password
# DB_PASSWORD=your_mysql_password

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Start server
python manage.py runserver
```

Backend runs at: **http://localhost:8000**

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: **http://localhost:3000**

## API Endpoints

| Method | Endpoint           | Description         | Auth     |
|--------|--------------------|---------------------|----------|
| POST   | /api/register/     | Register new user   | Public   |
| POST   | /api/login/        | Get JWT tokens      | Public   |
| POST   | /api/token/refresh/| Refresh JWT token   | Public   |
| GET    | /api/todos/        | List user's todos   | Required |
| POST   | /api/todos/        | Create new todo     | Required |
| DELETE | /api/todos/{id}/   | Delete a todo       | Required |

## Environment Variables

### Backend (.env)

| Variable   | Description            | Default  |
|------------|------------------------|----------|
| SECRET_KEY | Django secret key      | —        |
| DEBUG      | Debug mode             | True     |
| DB_NAME    | MySQL database name    | todo_db  |
| DB_USER    | MySQL username         | root     |
| DB_PASSWORD| MySQL password         | —        |
| DB_HOST    | MySQL host             | localhost|
| DB_PORT    | MySQL port             | 3306     |

### Frontend (.env.local)

| Variable              | Description    | Default                      |
|-----------------------|----------------|------------------------------|
| NEXT_PUBLIC_API_URL   | Backend API URL| http://localhost:8000/api    |
=======
# todo-manager-system
Full-stack Todo application built with Django REST Framework, Next.js, and MySQL featuring JWT authentication and real-time task management.
>>>>>>> e497e1ff538b129c923dfdcd39e85eeb20ea6ca2
