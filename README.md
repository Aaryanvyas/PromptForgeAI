# PromptForge AI 🚀

An advanced, full-stack AI Prompt Optimization Studio designed to help you draft, enhance, and test AI prompts using advanced prompt engineering techniques. This platform leverages the Google Gemini API to automatically refine inputs and deliver superior results.

## 🌟 Features

- **Prompt Studio**: An interactive interface to write base prompts and apply optimization techniques.
- **Advanced AI Integration**: Powered by Google Gemini AI (`gemini-2.5-flash`) for real-time prompt enhancement.
- **Multiple Optimization Techniques**:
  - *Chain of Thought*: Instructs the AI to reason step-by-step.
  - *Role Prompting*: Assigns a specific expert persona for targeted responses.
  - *Few-Shot*: Provides structured examples for consistent formatting.
- **Prompt History**: Automatically logs your enhanced prompts for future reference (MongoDB integration ready).
- **Modern UI/UX**: Built with React, Tailwind CSS v4, and Framer Motion for beautiful glassmorphism designs and fluid micro-animations.
- **A/B Testing Ready**: UI built to support comparative testing between different prompt outputs.

## 💻 Tech Stack

**Frontend:**
- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- React Router DOM
- Lucide React (Icons)

**Backend:**
- Node.js
- Express
- TypeScript
- MongoDB & Mongoose
- Google GenAI SDK (`@google/genai`)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or a MongoDB URI)
- Google Gemini API Key

### 1. Clone the repository
```bash
git clone https://github.com/Aaryanvyas/PromptForgeAI.git
cd PromptForgeAI
```

### 2. Setup Backend
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/promptforge
GEMINI_API_KEY=your_gemini_api_key_here
```
Start the backend development server:
```bash
npm run dev
```

### 3. Setup Frontend
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

### 4. Access the App
Open your browser and navigate to `http://localhost:5173`.

## 📁 Project Structure

```
PromptForgeAI/
├── backend/
│   ├── src/
│   │   ├── models/        # Mongoose database schemas
│   │   ├── routes/        # Express API endpoints
│   │   ├── services/      # AI and business logic
│   │   └── index.ts       # Backend entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/    # Reusable React components (Sidebar, etc.)
    │   ├── pages/         # Page views (Home, Studio, History)
    │   ├── App.tsx        # Application routing
    │   └── index.css      # Global Tailwind v4 styles
    └── package.json
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
