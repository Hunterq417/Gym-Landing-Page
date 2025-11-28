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