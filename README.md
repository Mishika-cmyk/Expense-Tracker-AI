# Expense Tracker

Expense Tracker is a full-stack web application for keeping track of personal expenses.

I built this project using Angular for the frontend, FastAPI for the backend, and MySQL for the database. The application supports multiple users, and each user can manage their own expenses.

## What the application does

* User registration and login
* JWT-based authentication
* Add expenses
* View expenses
* Edit expenses
* Delete expenses
* Dashboard showing total spending and number of expenses
* Spending by category
* Monthly spending summary
* Average expense
* Highest spending category
* Basic spending insights
* Separate expense data for different users

## Technologies used

**Frontend**

* Angular
* TypeScript
* HTML
* CSS
* Bootstrap

**Backend**

* Python
* FastAPI
* SQLAlchemy
* Pydantic
* JWT
* Passlib
* bcrypt

**Database**

* MySQL
* PyMySQL

**Tools**

* Visual Studio Code
* MySQL
* Swagger UI
* Git

## Project structure

```text
Expense-Tracker-AI/
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── crud/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── utils/
│   ├── .env
│   └── requirements.txt
│
├── database/
├── docs/
├── frontend/
│   └── src/
│       └── app/
│           ├── components/
│           ├── guards/
│           ├── models/
│           └── services/
│
└── screenshots/
```

## How it works

A new user can register using their name, email and password. The password is hashed before being stored in the database.

After login, the backend returns a JWT access token. The frontend stores the token and uses it when making requests to protected APIs.

After logging in, the user can open the dashboard or manage expenses.

An expense contains:

* Title
* Amount
* Category
* Payment method
* Expense date
* Notes

When editing an expense, the existing values are loaded into the form. The user can change only the field they want and save the changes.

## Authentication

Authentication is handled by FastAPI using JWT tokens and the OAuth2 password flow.

The Angular application also has an authentication guard. Pages such as the dashboard and expense pages are protected from users who are not logged in.

The backend also checks the authenticated user before returning or modifying expense data.

## Multiple users

The application supports multiple users.

Every expense has a `user_id` which identifies the user who created it. When expenses are requested, the backend uses the logged-in user's ID to return that user's expenses.

For example:

```text
User A → User A's expenses
User B → User B's expenses
```

This prevents users from seeing or modifying another user's expenses.

## Dashboard

The dashboard gives a quick overview of the user's spending.

It currently shows:

* Total spending
* Number of expenses
* Spending by category
* Monthly spending
* Average expense
* Highest spending category
* Amount spent in the highest category
* A basic spending message

## Database

The MySQL database is named:

```text
expense_tracker_db
```

It contains two tables.

### users

```text
id
name
email
password
created_at
```

The email is unique and the password is stored in hashed form.

### expenses

```text
id
title
amount
category
payment_method
expense_date
notes
created_at
user_id
```

`user_id` connects an expense to the user who created it.

## Running the backend

Open a terminal in the `backend` folder.

Install the dependencies:

```text
py -m pip install -r requirements.txt
```

Make sure MySQL is running and the database settings are present in the `.env` file.

Start the FastAPI server:

```text
py -m uvicorn app.main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

Swagger UI is available at:

```text
http://127.0.0.1:8000/docs
```

## Running the frontend

Open another terminal in the `frontend` folder.

Install the packages:

```text
npm install
```

Start Angular:

```text
ng serve
```

Then open:

```text
http://localhost:4200/
```

## Main application flow

```text
Register
   ↓
Login
   ↓
Dashboard
   ↓
View Expenses
   ↓
Add / Edit / Delete Expenses
   ↓
View Updated Dashboard
   ↓
Logout
```

## Current status

The main functionality of the application is complete and has been tested during development.

The application currently focuses on authentication, expense management, user-specific data and basic spending analysis.

Some possible future additions are better charts, budget tracking, expense export and more advanced reports.
