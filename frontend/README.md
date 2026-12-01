
# CampusMate AI

### Learn Smarter. Practice Better. Grow Faster.

CampusMate AI is an AI-powered student learning and career preparation platform designed to help college students improve their technical skills, prepare for interviews, practice aptitude, and track their learning progress.

## Features

- **AI Study Mentor** – Get AI-powered answers to academic and programming questions.
- **Coding Practice Arena** – Practice coding problems and save submissions.
- **Aptitude Arena** – Improve quantitative, logical, and verbal reasoning.
- **AI Notes Maker** – Create, manage, and organize study notes.
- **Mock Interview Studio** – Practice interview questions and receive AI feedback.
- **Personalized Learning Roadmap** – Track learning topics and progress.
- **Performance Dashboard** – View learning statistics and activities.
- **Student Profile** – Manage profile information and achievements.
- **Dark & Light Mode** – Switch between two visual themes.

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Gemini API

## Project Structure

```text
CampusMate-AI/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── features/
│       ├── pages/
│       ├── services/
│       ├── store/
│       └── utils/
│
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── server.js
```

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CampusMate-AI
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Environment Variables

Never upload your actual API keys, database credentials, or JWT secrets to GitHub.

## Future Improvements

- Secure online code execution using an isolated sandbox.
- More coding challenges and test cases.
- Advanced performance analytics.
- More AI-powered learning tools.
- Improved student achievement tracking.

## Project Status

Development in progress.

---

**CampusMate AI**  
Learn Smarter. Practice Better. Grow Faster.
