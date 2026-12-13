# InterviewIQ

InterviewIQ is a full-stack mock interview app for students and job seekers. Pick a target role, practice a timed voice interview, and review AI feedback before your next interview.

## What you can do

- **Set up a mock interview:** Choose a role, experience level, and interview mode. Optionally upload a PDF résumé to tailor questions to your skills and projects.
- **Practice out loud:** Answer five timed questions. The browser reads the questions aloud and transcribes spoken answers on supported browsers.
- **Review your performance:** See feedback on your answers, revisit past sessions, and download a PDF report.
- **Try the checkout demo:** The pricing page integrates Razorpay for credit packs. Use Test Mode for demos; do not use live keys or real payment details.

## Tech stack

React, Vite, Tailwind CSS, Redux Toolkit, React Router, Node.js, Express, MongoDB, Mongoose, Firebase Google Sign-In, Groq, PDF.js, and jsPDF.

## Run locally

Prerequisites: Node.js and npm, a local or hosted MongoDB instance, a Groq API key, Firebase with Google Sign-In enabled, and Razorpay Test Mode keys.

If you already have the repository locally, skip the clone step.

```bash
git clone https://github.com/9336Sanjay72/ai-interview-agent.git
cd ai-interview-agent
```

**1. Configure the backend.** Create `Backend/.env`:

```dotenv
PORT=3000
MONGODB_URL=mongodb://127.0.0.1:27017/interviewiq
JWT_SECRET_KEY=replace_with_a_long_random_secret
GROQ_API_KEY=your_groq_api_key
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_test_secret
```

**2. Configure Google Sign-In.** Create `Frontend/.env`:

```dotenv
VITE_FIREBASE_APIKEY=your_firebase_web_api_key
```

If you use your own Firebase project, update the other web app settings in [`Frontend/src/utils/firebase.js`](Frontend/src/utils/firebase.js) to match it, and add `localhost` to your authorized domains if needed. Do not commit `.env` files or put backend secrets in `VITE_` variables.

**3. Start both apps.** Run these in two separate terminals from the repository root.

Backend:

```bash
cd Backend
npm install
npm run dev
```

Frontend:

```bash
cd Frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs on port `3000`. For voice practice, try Chrome or Edge and allow microphone access.

## Quick demo

Sign in with Google → choose a role and interview mode → optionally upload a sample PDF résumé → answer the questions → open the feedback report or download it as a PDF.

Use a fictional résumé for demos. When you upload a résumé, the backend extracts its text and sends it to Groq to personalize the interview.
