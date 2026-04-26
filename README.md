# 💰 Fund Keeper — Personal Expense Tracker

A full-stack expense tracking web application built with **Django REST Framework** (backend) and **React** (frontend). Track your daily expenses, categorize spending, and view monthly summaries — all in one place.

---

## 🚀 Features

- Add, edit, and delete expense records
- Categorize expenses (Food, Transport, Utilities, Entertainment, etc.)
- Filter expenses by category and date range
- Monthly summary with total spend per category
- REST API backend with JSON responses
- Persistent storage using SQLite3

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Python 3, Django 4, Django REST Framework |
| Database | SQLite3 |
| Frontend | React, Axios |
| API | RESTful JSON API |

---

## 📁 Project Structure

```
Fund-keeper/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── fundkeeper/         # Django project config
│   │   ├── settings.py
│   │   └── urls.py
│   └── expenses/           # Core app
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       └── urls.py
└── frontend/
    ├── package.json
    └── src/
        ├── App.js
        ├── api/
        │   └── expenses.js
        └── components/
            ├── ExpenseForm.js
            ├── ExpenseList.js
            └── Summary.js
```

---

## ⚙️ Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- pip

---

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

API will be available at `http://localhost:8000/api/`

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

App will run at `http://localhost:3000/`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses/` | List all expenses |
| POST | `/api/expenses/` | Create a new expense |
| GET | `/api/expenses/<id>/` | Retrieve single expense |
| PUT | `/api/expenses/<id>/` | Update an expense |
| DELETE | `/api/expenses/<id>/` | Delete an expense |
| GET | `/api/expenses/summary/` | Monthly summary by category |

---

## 📊 Sample API Response

```json
{
  "id": 1,
  "title": "Lunch at cafe",
  "amount": "250.00",
  "category": "Food",
  "date": "2025-03-15",
  "notes": "Team lunch"
}
```

---

## 🗂️ Expense Categories

- Food & Dining
- Transport
- Utilities
- Entertainment
- Healthcare
- Shopping
- Others

---

## 📌 Why I Built This

I built Fund Keeper to practice building a complete full-stack application — designing REST APIs, connecting a frontend to a backend, and handling real-world concerns like input validation, error handling, and structured data responses. The project helped me get comfortable with the Django REST Framework workflow end to end.

---

## 📄 License

MIT License
