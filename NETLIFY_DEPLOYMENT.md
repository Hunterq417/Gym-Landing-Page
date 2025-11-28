# Deploying Gym Landing Page to Netlify

## Prerequisites
- A Netlify account (free at [netlify.com](https://netlify.com))
- This repository cloned locally

## Deployment Steps

### 1. Deploy Frontend to Netlify

1. Go to [Netlify](https://netlify.com) and sign in/up
2. Click "New site from Git"
3. Connect your Git provider (GitHub, GitLab, or Bitbucket)
4. Select your gym landing page repository
5. Configure the deployment settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `build`

6. Click "Deploy site"

### 2. Environment Variables Setup

In Netlify dashboard:
1. Go to Site settings → Build & deploy → Environment
2. Add these environment variables:
   ```
   REACT_APP_API_URL=https://your-backend-url.com/api
   ```

### 3. Custom Domain (Optional)

1. In Netlify dashboard, go to Settings → Domain management
2. Add your custom domain
3. Follow DNS configuration instructions

## Important Notes

- The frontend will be deployed at a Netlify URL (e.g., `your-site-name.netlify.app`)
- The backend needs to be deployed separately (see Backend Deployment section)
- Make sure to update `REACT_APP_API_URL` with your actual backend URL

## Backend Deployment Options

Since Netlify only hosts static sites, you'll need to deploy your backend separately:

### Option 1: Render (Recommended)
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

### Option 2: Heroku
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

## Updating Your Application

To update your deployed site:
1. Push changes to your repository
2. Netlify will automatically rebuild and deploy the frontend
3. For backend changes, redeploy using your chosen platform

## Troubleshooting

### CORS Issues
If you encounter CORS issues, update your backend server.js to include your Netlify domain:

```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-site-name.netlify.app']
}));
```

### API Connection Issues
Ensure `REACT_APP_API_URL` in Netlify environment variables points to your deployed backend URL.