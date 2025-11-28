---
description: Set up a local MongoDB database for the Gym Landing Page
---

# Local MongoDB Setup Guide

This project requires a MongoDB database to store user memberships and contact messages. Follow these steps to set it up locally.

## Prerequisites

- [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed on your machine.
- [MongoDB Compass](https://www.mongodb.com/products/compass) (optional, for viewing data).

## Step 1: Install and Start MongoDB

1.  Download and install MongoDB Community Server from the link above.
2.  During installation, choose "Run service as Network Service user" (default).
3.  Ensure "Install MongoDB Compass" is checked if you want a GUI.
4.  After installation, the MongoDB service should start automatically.
    - On Windows, you can check `Services` app and look for "MongoDB Server".

## Step 2: Verify Connection

1.  Open a terminal and run:
    ```bash
    mongosh
    ```
    (Or `mongo` if you installed an older version).
2.  If it connects, you are good to go! The default URI is `mongodb://localhost:27017`.

## Step 3: Configure the Application

1.  The backend is already configured to use `mongodb://localhost:27017/gym_landing` by default.
2.  If you want to use a different URI (e.g., MongoDB Atlas), create a `.env` file in the `backend` directory:
    ```env
    MONGODB_URI=your_connection_string_here
    PORT=5000
    JWT_SECRET=your_jwt_secret
    ```

## Step 4: Run the Application

1.  Start the backend:
    ```bash
    cd backend
    npm run dev
    ```
2.  You should see: `MongoDB connected successfully`.

## Troubleshooting

- **Connection Refused**: Ensure the MongoDB service is running.
- **Authentication Error**: If your local MongoDB has auth enabled, include the username/password in the URI: `mongodb://user:pass@localhost:27017/gym_landing`.
