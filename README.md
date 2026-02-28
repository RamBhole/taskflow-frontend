# TaskFlow Frontend

A modern, responsive task management application built with React. Features beautiful UI with smooth animations, real-time task filtering, and secure JWT authentication integration.

## 🚀 Live Demo

- **Live Application:** [https://taskflow-frontend-coral.vercel.app](https://taskflow-frontend-coral.vercel.app)
- **Backend API:** [https://taskflow-backend-production-b809.up.railway.app](https://taskflow-backend-production-b809.up.railway.app)

## 🛠️ Tech Stack

- **Framework:** React 18
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Styling:** Custom CSS with modern animations
- **Font:** Poppins (Google Fonts)
- **Deployment:** Vercel

## ✨ Features

- **Authentication**
  - User registration and login
  - JWT token-based authentication
  - Secure password handling
  - Auto-redirect on authentication status

- **Task Management**
  - Create, edit, and delete tasks
  - Real-time task statistics dashboard
  - Filter tasks by status (All, To Do, In Progress, Done)
  - Priority indicators (Low, Medium, High)
  - Task status tracking with color-coded badges

- **User Experience**
  - Responsive design for all devices
  - Smooth animations and transitions
  - Interactive task cards with hover effects
  - Modal-based task creation/editing
  - Real-time updates after actions

- **Design**
  - Warm brown color palette (#E4C59E, #AF8260, #803D3B, #322C2B)
  - Gradient backgrounds with floating animations
  - Professional Poppins font family
  - Clean, modern UI with intuitive navigation

## 📸 Screenshots

### Login Page
Beautiful gradient background with smooth animations

### Dashboard
Real-time statistics with task cards and filtering options

### Task Management
Modal-based task creation with form validation

## 🔧 Local Setup

### Prerequisites
- Node.js 16+ and npm
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/RamBhole/taskflow-frontend.git
cd taskflow-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API URL**

Create `.env` file in root:
```env
REACT_APP_API_URL=http://localhost:8080/api
```

For production, update to your deployed backend URL.

4. **Start development server**
```bash
npm start
```

Application will open at `http://localhost:3000`

## 📦 Project Structure
```
src/
├── components/           # Reusable components
│   ├── TaskCard.js      # Individual task card component
│   └── TaskModal.js     # Task create/edit modal
├── pages/               # Page components
│   ├── Login.js         # Login page
│   ├── Register.js      # Registration page
│   └── Dashboard.js     # Main dashboard
├── services/            # API service layer
│   └── api.js          # Axios configuration & API calls
├── styles/              # CSS stylesheets
│   ├── Auth.css        # Authentication pages styling
│   ├── Dashboard.css   # Dashboard styling
│   ├── TaskCard.css    # Task card styling
│   └── TaskModal.css   # Modal styling
├── App.js              # Main app component with routing
└── index.js            # Entry point
```

## 🎨 Color Palette
```css
Primary Colors:
- Light Beige: #E4C59E
- Medium Brown: #AF8260
- Dark Brown: #803D3B
- Darkest Brown: #322C2B

Gradients:
background: linear-gradient(135deg, #E4C59E 0%, #AF8260 50%, #803D3B 100%);
```

## 📱 Responsive Design

- **Desktop:** Full-featured dashboard with task grid
- **Tablet:** Adaptive layout with 2-column task grid
- **Mobile:** Single-column layout with touch-optimized controls

## 🔌 API Integration

All API calls are centralized in `src/services/api.js`:
```javascript
// Authentication
register(userData)
login(credentials)

// Tasks
getAllTasks(userId)
getTasksByStatus(userId, status)
createTask(userId, taskData)
updateTask(taskId, taskData)
deleteTask(taskId)
```

JWT tokens are automatically included in requests via Axios interceptors.

## 🧪 Testing the Application

1. **Register a new account**
   - Navigate to registration page
   - Fill in name, email, and password
   - Submit form

2. **Login**
   - Use registered credentials
   - Receive JWT token (stored in localStorage)

3. **Create Tasks**
   - Click "+ New Task" button
   - Fill in title, description, status, and priority
   - Save task

4. **Manage Tasks**
   - Edit: Click "Edit" button on task card
   - Delete: Click "Delete" button with confirmation
   - Filter: Use status filter buttons (All, To Do, In Progress, Done)

## 🌐 Deployment

### Vercel Deployment

1. **Push code to GitHub**
```bash
git add .
git commit -m "Deploy to Vercel"
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables

3. **Environment Variables**
```
REACT_APP_API_URL=https://your-backend-url.railway.app/api
```

4. **Deploy!**
   - Vercel will automatically build and deploy
   - Get your production URL

## 🔐 Environment Variables
```env
# Development
REACT_APP_API_URL=http://localhost:8080/api

# Production
REACT_APP_API_URL=https://taskflow-backend-production-b809.up.railway.app/api
```

## 📜 Available Scripts
```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (irreversible)
npm run eject
```

## 🚀 Build & Production
```bash
# Create optimized production build
npm run build

# Output directory: build/
# Ready to deploy to any static hosting service
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Ram Bhole**

- GitHub: [@RamBhole](https://github.com/RamBhole)
- LinkedIn: [Ram Bhole](https://linkedin.com/in/ram-bhole623)
- Portfolio: [rambhole-portfolio.netlify.app](https://rambhole-portfolio.netlify.app)

## 🙏 Acknowledgments

- React Documentation
- Vercel Platform
- Google Fonts (Poppins)
- Axios Library

## 🔗 Related

**Backend Repository:** [taskflow-backend](https://github.com/RamBhole/taskflow-backend)

---

⭐ **If you found this project helpful, please give it a star!** ⭐
