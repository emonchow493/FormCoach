# FormCoach - AI-Powered Exercise Form Analysis

FormCoach is a full-stack web application that helps users learn and maintain proper exercise form through AI-powered video analysis and interactive chat assistance.

## Features

- **Video Library**: Browse a collection of correct form exercise videos
- **AI Form Analysis**: Upload workout videos for AI-powered form feedback
- **Interactive Chat**: Ask questions about exercise technique and get AI responses
- **Modern UI**: Clean, responsive React frontend
- **RESTful API**: Flask backend with comprehensive endpoints

## Architecture

### Frontend (React)
- **Framework**: React 18 with Create React App
- **Routing**: React Router for navigation
- **HTTP Client**: Axios for API communication
- **Styling**: CSS modules with modern design

### Backend (Flask)
- **Framework**: Flask with SQLAlchemy ORM
- **Database**: PostgreSQL (with SQLite fallback for development)
- **AI Integration**: OpenAI Vision API for video analysis
- **File Handling**: Secure video upload and processing
- **CORS**: Cross-origin resource sharing enabled

## Project Structure

```
FormCoach/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── exercise_video.py
│   │   │   └── user_upload.py
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── videos.py
│   │   │   ├── upload.py
│   │   │   ├── analyze.py
│   │   │   └── chat.py
│   │   ├── utils/
│   │   │   ├── __init__.py
│   │   │   ├── video_analyzer.py
│   │   │   └── chat_assistant.py
│   │   └── __init__.py
│   ├── tests/
│   │   ├── __init__.py
│   │   └── test_routes.py
│   ├── requirements.txt
│   ├── run.py
│   └── seed_data.py
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── VideoLibrary.js
│   │   │   ├── VideoCard.js
│   │   │   ├── UploadForm.js
│   │   │   └── Chat.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── Dockerfile
├── .env.example
└── README.md
```

