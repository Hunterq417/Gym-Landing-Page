# Aura Fitness Landing Page

A modern, fully responsive gym landing page built with the MERN stack (MongoDB, Express.js, React, Node.js). This project features Aura Fitness branding with beautiful UI, dark mode, Framer Motion animations, contact form functionality, membership plans, and a comprehensive backend API.

## 🚀 Features

### Frontend
- **Modern UI Design**: Clean, professional design with gradients and animations
- **Fully Responsive**: Works perfectly on all devices (mobile, tablet, desktop)
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Interactive Components**:
  - Fixed navigation with smooth scrolling
  - Hero section with call-to-action buttons
  - About section with feature highlights
  - Services showcase
  - Pricing plans with API integration
  - Testimonials slider
  - Contact form with validation
  - Footer with newsletter signup

### Backend
- **RESTful API**: Complete REST API with proper error handling
- **MongoDB Integration**: Database models for users, contacts, and memberships
- **Authentication**: JWT-based authentication system
- **Contact Management**: Handle contact form submissions
- **Membership System**: Manage different membership plans and subscriptions
- **Input Validation**: Comprehensive validation and sanitization

## 🛠️ Technology Stack

### Frontend
- React.js
- Axios for API calls
- Modern CSS with animations
- Font Awesome icons
- Google Fonts (Poppins)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests
- dotenv for environment variables

## 📁 Project Structure

```
Gym landing page/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Contact.js
│   │   └── Membership.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── contact.js
│   │   └── membership.js
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   ├── Services.js
│   │   │   ├── Pricing.js
│   │   │   ├── Testimonials.js
│   │   │   ├── Contact.js
│   │   │   └── Footer.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# The .env file is already created with default values
# Update MongoDB URI if needed
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🔧 Configuration

### Environment Variables (Backend)

The `.env` file in the backend directory contains:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gym_landing
JWT_SECRET=gym_landing_jwt_secret_key_2024
NODE_ENV=development
```

### API Base URL (Frontend)

The frontend automatically connects to `http://localhost:5000/api` for development. You can modify this in `src/services/api.js`.

## 📊 API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Contact Routes
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions (admin)
- `GET /api/contact/:id` - Get single contact submission
- `PUT /api/contact/:id` - Update contact submission
- `DELETE /api/contact/:id` - Delete contact submission

### Membership Routes
- `GET /api/membership/plans` - Get available membership plans
- `POST /api/membership/subscribe` - Subscribe to a membership plan
- `GET /api/membership/user/:userId` - Get user memberships
- `GET /api/membership` - Get all memberships (admin)
- `PUT /api/membership/:id/status` - Update membership status

### Health Check
- `GET /api/health` - API health check

## 🎨 Design Features

- **Color Scheme**: Orange gradient (#ff6b35 to #f7931e) with dark accents
- **Typography**: Poppins font family for modern look
- **Animations**: Smooth fade-in, slide-in effects
- **Cards**: Hover effects with shadow and transform
- **Buttons**: Gradient backgrounds with hover animations
- **Responsive**: Mobile-first approach with breakpoints

## 🚀 Deployment

### Frontend Deployment (Netlify)

1. Go to [Netlify](https://netlify.com) and sign in/up
2. Click "New site from Git"
3. Connect your Git provider (GitHub, GitLab, or Bitbucket)
4. Select your gym landing page repository
5. Configure the deployment settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Add environment variables in Netlify dashboard:
   - `REACT_APP_API_URL` pointing to your deployed backend URL
7. Click "Deploy site"

### Frontend Deployment (Other Platforms)
```bash
cd frontend
npm run build
# Deploy the build folder to your hosting service
```

### Backend Deployment
1. Set up environment variables on your hosting platform
2. Install dependencies: `npm install`
3. Start the server: `npm start`

### Backend Deployment Options

#### Option 1: Render (Recommended)
1. Go to [render.com](https://render.com)
2. Create a new Web Service
3. Connect your repository
4. Set these values:
   - **Runtime**: Node
   - **Build command**: `npm install`
   - **Start command**: `npm start`
   - **Root directory**: `backend`
5. Add environment variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=production
   ```

#### Option 2: Heroku
1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_connection_string
   heroku config:set JWT_SECRET=your_jwt_secret_key
   heroku config:set NODE_ENV=production
   ```
5. Deploy: `git subtree push --prefix backend heroku master`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🔒 Security Features

- JWT authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Environment variables for sensitive data

## 🎯 Key Components

### Header
- Fixed navigation with blur backdrop
- Smooth scrolling to sections
- Mobile hamburger menu
- Logo with brand colors

### Hero Section
- Full-screen background with overlay
- Animated content with call-to-action buttons
- Floating statistics cards
- Responsive design

### Pricing Section
- Dynamic plan loading from API
- Interactive plan selection
- Popular plan highlighting
- FAQ section

### Contact Form
- Real-time validation
- API integration
- Success/error messaging
- Contact information display

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

If you have any questions or issues, please open an issue in the GitHub repository.

## 📸 Screenshots

The landing page includes:
- Modern hero section with gradient background
- Service cards with icons and hover effects
- Pricing plans with comparison features
- Testimonial slider with member photos
- Contact form with real-time validation
- Responsive design for all devices

---

Made with ❤️ for fitness enthusiasts and gym owners who want a professional online presence.