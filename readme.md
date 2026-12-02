
# Sai's Developer Portfolio

A personal developer portfolio built to showcase my skills, projects, education, and achievements.

The project uses a frontend website connected to a Python FastAPI backend and a MySQL database.

## Features

- Responsive portfolio website
- Dark and light theme
- Mobile navigation menu
- Technical skills section
- Projects loaded from the backend API
- Project category filtering
- Contact form with backend integration
- MySQL database for storing contact messages
- Protected admin API for managing messages

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- FastAPI
- SQLAlchemy

### Database
- MySQL

### Tools
- Visual Studio Code
- Git
- GitHub

## Project Structure

```text
my-portfolio/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
│
├── photos/
│   └── profile.png
│
├── documents/
│   └── resume.pdf
│
└── backend/
    ├── main.py
    ├── database.py
    ├── models.py
    ├── schemas.py
    ├── requirements.txt
    ├── .env
    ├── config.py
    ├── crud.py
    ├── security.py
    └── admin.py
```

## Requirements

Install the following software before running the project:

1. Python 3.10 or newer
2. MySQL Server
3. Visual Studio Code
4. A modern web browser
5. VS Code Live Server extension

## Backend Setup

Open a terminal and move into the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
pip install -r requirements.txt
```

## Database Setup

Open MySQL and create the database:

```sql
CREATE DATABASE portfolio_db;
```

Update the database password in the backend `.env` file.

Never publish your actual database password or admin token.

## Run the Backend

From inside the backend folder, run:

```bash
fastapi dev main.py
```

Backend address:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

## Run the Frontend

1. Open the main project folder in VS Code.
2. Install the Live Server extension if it is not installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The frontend will normally open at:

http://127.0.0.1:5500

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Check backend status |
| GET | `/about` | About information |
| GET | `/skills` | Skills information |
| GET | `/projects` | Get projects |
| POST | `/contact` | Submit contact message |
| GET | `/admin/messages` | View contact messages |
| DELETE | `/admin/messages/{id}` | Delete a contact message |

Admin endpoints require authentication.

## Security

- Database credentials are stored in `.env`.
- Secret configuration files are excluded from Git.
- Admin endpoints require a secret token.
- Contact form data is validated by the backend.

## Future Improvements

- Deploy the frontend and backend
- Add more projects
- Add project screenshots
- Improve SEO
- Add automated tests

## Author

Sai

Computer Science and Engineering Student

Portfolio project built as a practical full-stack development learning project.
