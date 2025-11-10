# 🎓 GradeBook Analyzer - Modern Student Management System

A futuristic, full-stack web application for analyzing and managing student grades with real-time statistics, beautiful visualizations, and comprehensive security features.

## ✨ Features

### Frontend
- 🎨 Modern, responsive UI with Tailwind CSS
- 🌓 Dark mode support
- 📊 Interactive charts and data visualization (Recharts)
- 🔍 Real-time search and filtering
- 📱 Mobile-friendly design
- ⚡ Fast and smooth user experience

### Backend
- 🔐 JWT-based authentication
- 🛡️ Security features (Helmet, CORS, Rate Limiting)
- 💾 SQLite database for easy deployment
- ✅ Input validation and sanitization
- 📈 Real-time statistics calculation
- 🔄 RESTful API design

### Security
- Password hashing with bcrypt
- JWT token authentication
- Rate limiting to prevent abuse
- Input validation on all endpoints
- CORS configuration
- Helmet security headers

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project:**
```bash
cd gradebook-app
```

2. **Setup Backend:**
```bash
cd backend
npm install
npm start
```
The backend will run on `http://localhost:5000`

3. **Setup Frontend (in a new terminal):**
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:3000`

## 🔑 Default Login Credentials

- **Username:** demo
- **Password:** demo123

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Students (Protected)
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get single student
- `POST /api/students` - Add new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `GET /api/students/analytics/statistics` - Get statistics
- `POST /api/students/batch` - Batch import students

## 🎯 Grading System

- **A:** 90-100
- **B:** 80-89
- **C:** 70-79
- **D:** 60-69
- **F:** Below 60

**Pass Threshold:** 40 marks

## 📊 Statistics Calculated

- Average Score
- Median Score
- Maximum Score
- Minimum Score
- Grade Distribution
- Pass/Fail Summary
- Pass Rate Percentage

## 🛠️ Technology Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS 3.4
- Recharts (Data Visualization)
- Axios (HTTP Client)
- Vite (Build Tool)

### Backend
- Node.js
- Express.js
- SQLite (better-sqlite3)
- JWT (jsonwebtoken)
- bcryptjs (Password Hashing)
- express-validator (Input Validation)
- Helmet (Security Headers)
- CORS
- express-rate-limit

## 📁 Project Structure

```
gradebook-app/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── students.js
│   ├── utils/
│   │   └── gradeCalculator.js
│   ├── database.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## 🔒 Security Features

1. **Authentication:** JWT-based token authentication
2. **Password Security:** Bcrypt hashing with salt rounds
3. **Rate Limiting:** 100 requests per 15 minutes per IP
4. **Input Validation:** Express-validator on all inputs
5. **Security Headers:** Helmet middleware
6. **CORS:** Configured for specific origins
7. **SQL Injection Prevention:** Prepared statements

## 🎨 UI Features

- Gradient backgrounds
- Smooth animations and transitions
- Responsive design for all screen sizes
- Interactive charts and graphs
- Real-time data updates
- Search and filter functionality
- Modal dialogs for forms
- Toast notifications
- Loading states

## 📝 Usage Examples

### Adding a Student
1. Click "Add Student" button
2. Enter student name and marks (0-100)
3. Grade is automatically calculated
4. Student appears in the table with statistics updated

### Viewing Statistics
- Dashboard shows real-time statistics
- Grade distribution bar chart
- Pass/Fail pie chart
- Key metrics in cards

### Filtering Students
- Use search box to find students by name
- Filter by grade using dropdown
- Results update in real-time

## 🚀 Deployment

### Backend Deployment
1. Set environment variables in production
2. Change `JWT_SECRET` to a secure random string
3. Update CORS origin to your frontend URL
4. Deploy to services like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Update API base URL in `src/utils/api.js`
2. Build: `npm run build`
3. Deploy `dist` folder to Vercel, Netlify, or any static host

## 🤝 Contributing

This is a free and open-source project. Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Use it for learning

## 📄 License

MIT License - Free to use for personal and commercial projects

## 👨‍💻 Author

Created with ❤️ for modern education management

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for beautiful styling
- Recharts for data visualization
- Express.js community

---

**Happy Grading! 🎓✨**
