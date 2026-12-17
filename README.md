# InternTrack – Student Job & Internship Tracker

## 1. Project Overview

InternTrack is a web-based application developed to help students manage and track their job and internship applications in one place.

Students can maintain application details, monitor recruitment progress, manage interview schedules, and update their profiles through a simple and user-friendly dashboard.

The main objective is to make the job application process organized and easier for students.

## 2. Features

- **User Registration:** Create a new account.
- **User Login:** Secure authentication using encrypted passwords.
- **Dashboard:** View application information and recruitment status.
- **Application Management:** Add, view, edit, and delete job or internship applications.
- **Interview Tracking:** Maintain interview schedules.
- **Profile Management:** Update personal information.
- **Database Integration:** Store application and user information in MongoDB Atlas.

## 3. Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- REST API
- Mongoose
- bcryptjs

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Postman
- Git and GitHub

## AI Development Experience – Code0

I used the Code0 VS Code extension during the development and review of InternTrack to understand the project architecture, inspect code quality, review API implementation, and identify potential improvements.

### Code0 Activities

**1. Project Architecture Analysis**
- Used Code0 to understand the React frontend and Express backend structure.
- Reviewed the communication between frontend and backend.
- Independently verified the project files and API routes.

**2. Backend API Review**
- Used Code0 to review registration, login, and application management APIs.
- Examined input validation and error-handling practices.
- Verified the relevant API endpoints using Postman.

**3. MongoDB Integration Review**
- Used Code0 to examine MongoDB Atlas connectivity and Mongoose models.
- Reviewed user and application data operations.
- Independently checked database connectivity and application functionality.

**4. React Frontend Review**
- Used Code0 to analyze React components, forms, dashboard functionality, and API integration.
- Reviewed state management and error handling.
- Verified the frontend workflows through browser testing.

**5. Testing and Debugging Review**
- Used Code0 to identify missing test cases and possible edge cases.
- Reviewed registration, login, application management, and profile update workflows.
- Independently tested the major application features using the browser and Postman.

### Independent Verification

Code0 was used as a development assistance tool. I reviewed its suggestions, checked the relevant source code, and independently verified the application's functionality before accepting any changes.

### Outcome

Code0 helped me understand the project structure, review implementation quality, identify potential issues, and improve my debugging and testing approach.

## 4. Project Structure

```text
InternTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Application.js
│   │   └── User.js
│   ├── routes/
│   │   ├── applications.js
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── sidebar.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/akshaya53/InternTracker-.git
cd InternTracker-
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 6. API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| PUT | `/api/auth/profile/:id` | Update profile |

### Application APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications?user_id=USER_ID` | Get applications |
| POST | `/api/applications` | Add application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id?user_id=USER_ID` | Delete application |

## 7. Security

- Passwords are hashed using bcryptjs.
- MongoDB credentials are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Application records are associated with individual user IDs.

## 8. Testing

The following functionalities were tested:

- User registration and login.
- Dashboard loading.
- Adding job applications.
- Editing application details.
- Deleting applications.
- Updating profile information.
- MongoDB Atlas connectivity.
- Frontend production build.

## 9. Future Enhancements

- AI-powered job skill analysis.
- Automated interview reminders.
- Email notifications.
- Resume analysis.
- Advanced application analytics.

## 10. Repository

GitHub: https://github.com/akshaya53/InternTracker-

## 11. Conclusion

InternTrack provides a centralized platform for students to organize their job and internship applications. It combines a React frontend, Node.js and Express backend, and MongoDB database to provide an organized application tracking experience.