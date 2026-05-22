# CareerPilot AI - Universal Interview Prep

CareerPilot AI is a smart, AI-driven interview preparation platform designed to help you practice and perfect your interview skills. It leverages the power of Google's Gemini AI to conduct realistic, dynamic, and challenging mock interviews tailored to your role, experience level, and industry.

## Features

- **AI-Powered Mock Interviews**: Conduct realistic interviews powered by Google's Gemini models.
- **Tailored Sessions**: Customize your interview based on role, job category, interview type (behavioral, technical, stress, etc.), and experience level.
- **Adaptive Questioning**: The AI dynamically adjusts its questions based on your previous answers to dig deeper.
- **Detailed Evaluation**: Get comprehensive feedback across multiple dimensions including Domain Knowledge, Communication, Problem-Solving, and STAR methodology.
- **Interactive Dashboard**: Track your interview progress and see your readiness profile over time.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, CSS Variables for glassmorphism effects
- **Routing**: React Router
- **Charts**: Recharts (for visual evaluation summaries)
- **AI Integration**: `@google/genai` (Google Gemini API)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- A Google Gemini API Key

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   VITE_API_KEY=your_gemini_api_key_here
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000/`.

## Project Structure

- `components/`: Reusable UI components (like the Navbar).
- `pages/`: The main views of the application (Dashboard, InterviewSetup, InterviewSession, ResultsPage, ProfilePage).
- `services/`: API integration layer, containing the `geminiService.ts` for AI interactions.
- `types.ts`: TypeScript interfaces and type definitions used throughout the app.
- `constants.tsx`: Constants and mappings used in the setup forms and configurations.

## Notes

- The project uses the `import.meta.env.VITE_API_KEY` to access the API key in the Vite environment. Make sure your environment variables are prefixed with `VITE_` to be accessible on the client side.
