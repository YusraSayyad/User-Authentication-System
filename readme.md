# 🔐 User Authentication System

A simple and responsive **User Authentication System** built using **HTML, CSS, and JavaScript**.  
This project allows users to register, login, and access protected content using client-side validation and local storage (or backend if connected).

The system is designed for learning authentication flow and frontend form handling.
## 🚀 Features

- User Registration (Sign Up)
- User Login System
- Form validation (email, password checks)
- Password visibility toggle
- Store user data (LocalStorage or API-based backend)
- Responsive UI design
- Simple dashboard after login
- Logout functionality

## 🧑‍💻 Tech Stack

- HTML5 (Structure)
- CSS3 (Styling & Responsive UI)
- JavaScript (Logic & Validation)
- LocalStorage / SessionStorage (for demo authentication)

## 📂 Project Structure
auth-system/

│

├── index.html # Login Page

├── register.html # Registration Page

├── dashboard.html # Protected Page

│

├── css/

│ └── style.css # Styling file

│

├── js/

│ ├── login.js # Login logic

│ ├── register.js # Registration logic

│ └── auth.js # Authentication handling

│

└── README.md

## ▶️ How to Run the Project

1. Download or clone the repository
```bash
git clone https://github.com/your-username/auth-system.git

cd auth-system
Open index.html in your browser
OR use Live Server extension in VS Code


# 🟢 PART 6 — Functionality Overview

```md id="auth_p6"
## 🔐 How It Works

### Registration
- User enters name, email, password
- Data is validated
- Stored in LocalStorage (or sent to backend API)

### Login
- User enters credentials
- System checks stored data
- If correct → redirect to dashboard

### Dashboard
- Protected page (only accessible after login)
- Logout clears session/local storage

## 📌 Future Improvements
- Backend authentication using Node.js + Express
- JWT token-based login system
- Forgot password feature
- Email verification system
- Password encryption (bcrypt)
- Database integration (MongoDB / MySQL)

# 👩‍💻 Developer

Developed by **Yusra Sayyad**

A full-stack web development project built for learning and real-world practice.

---

# 📄 License

This project is for educational and portfolio purposes.
