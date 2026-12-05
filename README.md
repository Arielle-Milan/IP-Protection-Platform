# IP Protection Platform

A Blockchain-Based Digital Intellectual Property Protection System with AI-Powered Search.


## Project Overview

The IP Protection Platform enables creators and startups to protect their intellectual property through:
1. **Digital Timestamping** — SHA-256 cryptographic file fingerprinting
2. **Blockchain Verification** — Immutable ownership records via a custom blockchain ledger
3. **Automated Infringement Detection** — Hash comparison + AI similarity matching
4. **AI-Powered Search** — TF-IDF based similarity search using Scikit-learn

---

## Features

| Feature | Technology | Description |
|---------|------------|-------------|
| JWT Authentication | SimpleJWT | Secure user login/registration |
| SHA-256 Hashing | hashlib | Cryptographic file fingerprinting |
| Blockchain Ledger | Custom Python | Immutable record of registrations |
| AI Similarity Search | Scikit-learn | TF-IDF based work matching |
| Infringement Alerts | Hash + AI matching | Automatic duplicate detection |
| React Dashboard | Vite + Tailwind | Modern responsive UI |

---

## Technology Stack

### Backend
1. Django
2. Django REST Framework
3. SimpleJWT
4. django-cors-headers
5. Scikit-learn
6. NumPy

### Frontend
1. React
2. Vite
3. TailwindCSS
4. Axios
5. React Router DOM

### Database
1. SQLite (development)
2. PostgreSQL (production)

---

## Project Structure
ip-protection-platform/
│
├── backend/
│ ├── apps/
│ │ ├── accounts/ # User model, auth, JWT
│ │ ├── works/ # Upload, hashing, AI search
│ │ ├── alerts/ # Infringement alerts (placeholder)
│ │ └── blockchain/ # In-memory blockchain ledger
│ ├── config/ # Django settings, URLs
│ ├── media/ # Uploaded files
│ ├── manage.py
│ ├── requirements.txt
│ └── .env
│
├── frontend/
│ ├── src/
│ │ ├── api/ # Axios client
│ │ ├── components/ # Layout
│ │ ├── context/ # AuthContext
│ │ ├── pages/ # Login, Register, Dashboard, Upload, Search
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── package.json
│ └── .env
│
└── README.md


---

## 🚀 Local Development Setup

### Prerequisites

| Software | Version | Download |
|----------|---------|----------|
| Python | 3.11+ | [python.org](https://www.python.org/downloads/) |
| Node.js | 20.x+ | [nodejs.org](https://nodejs.org/) |
| Git | Latest | [git-scm.com](https://git-scm.com/) |

---

### Backend Setup
cd backend

# Create and activate virtual environment
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install --upgrade pip
pip install -r requirements.txt

# Create .env file
@'
SECRET_KEY=django-insecure-dev-key-12345
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
'@ | Out-File -Encoding utf8 .env

# Run migrations
python manage.py makemigrations accounts
python manage.py makemigrations works
python manage.py migrate

# Create superuser (for admin panel)
python manage.py createsuperuser

# Start backend server
python manage.py runserver
# → http://localhost:8000

--- 

# Frontend Setup
Done in a new terminal
cd frontend

# Install dependencies
npm install

# Create .env file
"VITE_API_URL=http://localhost:8000/api" | Out-File -Encoding utf8 .env

# Start frontend server
npm run dev
# → http://localhost:5173
