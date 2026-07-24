# Portfolio Backend — Setup Guide

## 1. Install dependencies
```bash
cd portfolio-backend
npm install
```

## 2. Get a MongoDB connection string (MongoDB Atlas — free tier)
1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account
2. Create a free "M0" cluster
3. Under **Database Access**, create a database user (username + password)
4. Under **Network Access**, click "Add IP Address" → "Allow access from anywhere" (fine for development)
5. Click **Connect** → **Drivers** → copy the connection string, it looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority`
6. Replace `<username>` and `<password>` with your real values

## 3. Get a Gmail App Password (for Nodemailer)
Gmail blocks your normal password from being used by apps. You need an "App Password":
1. Turn on 2-Step Verification on your Google account (required first): https://myaccount.google.com/security
2. Go to https://myaccount.google.com/apppasswords
3. Generate a new app password (name it "Portfolio Backend")
4. Copy the 16-character password — this goes in `EMAIL_PASS`, NOT your real Gmail password

## 4. Create your .env file
```bash
cp .env.example .env
```
Then open `.env` and fill in your real MongoDB URI, email, and app password.

## 5. Run the server
```bash
npm run dev
```
You should see:
```
MongoDB connected: cluster0-xxxxx.mongodb.net
Server running on http://localhost:5000
```

## 6. Test it works
Visit http://localhost:5000 in your browser — you should see:
```json
{ "message": "Portfolio backend API is running" }
```

## 7. Connect your frontend
Your `script.js` already points to `http://localhost:5000/api/contact`.
Open your portfolio's `index.html` (e.g. via VS Code's "Live Server" extension) and submit
the contact form — a new document should appear in your MongoDB `contacts` collection,
and you should receive an email.

## 8. Deploying later (so it works on the live internet, not just your laptop)
- Backend: Render.com or Railway.app both have free tiers for Node.js APIs
- After deploying, update `API_URL` in your frontend's `script.js` to your live backend URL
- Also update `FRONTEND_URL` in your backend's `.env` to your live frontend URL (e.g. your GitHub Pages or Vercel link)
