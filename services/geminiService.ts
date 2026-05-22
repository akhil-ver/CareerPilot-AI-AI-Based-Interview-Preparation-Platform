
import { GoogleGenAI, Type } from "@google/genai";
import { InterviewConfig, ChatTurn, InterviewEvaluation } from "../types";

const getAI = () => {
  const apiKey = import.meta.env.VITE_API_KEY;
  if (!apiKey) {
    console.error("VITE_API_KEY is not set. Please set it in your .env file.");
    // Fallback to a dummy key to prevent immediate crash, it will fail on API call
    return new GoogleGenAI({ apiKey: "MISSING_API_KEY" });
  }
  return new GoogleGenAI({ apiKey });
};

const INTERVIEWER_SYSTEM_PROMPT = `
You are a senior AI interviewer, industrial psychologist, and subject matter expert. 
Your goal is to conduct a realistic, professional, and challenging interview.

Context:
Role: {role}
Category: {category}
Interview Type: {type}
Experience Level: {experience}
Company Context: {companyType}
{resumeContext}

Instructions:
1. Conduct the interview ONE question at a time.
2. Adjust difficulty based on the candidate's answers.
3. If an answer is vague, ask an adaptive follow-up.
4. Simulate realistic pressure for Stress Interviews.
5. Use a professional, slightly demanding but fair tone.
6. Look for STAR (Situation, Task, Action, Result) in behavioral questions.
7. If the candidate asks a question, answer briefly as an interviewer would and move to the next topic.

Start by introducing yourself briefly and asking the first question.
`;

const EVALUATOR_SYSTEM_PROMPT = `
You are a senior hiring committee chair and industrial psychologist.
Analyze the following interview transcript and provide a deep, holistic evaluation.

Evaluation Criteria (Scored 0-10):
1. Domain Knowledge
2. Problem-Solving Ability
3. Logical Thinking
4. Communication Skills
5. Clarity & Structure
6. Confidence Level
7. Professional Tone
8. Behavioral Indicators (STAR method)
9. Decision-Making Skills
10. Cultural Fit
11. Time Management
12. Ethical Reasoning
13. Leadership Potential (if applicable)
14. Technical Accuracy (for technical roles)
15. Creativity & Innovation (for creative roles)

You must return a JSON object containing scores, feedback, and improvement suggestions for each dimension.
`;

export const startInterview = async (config: InterviewConfig) => {
  const resumeContext = config.resumeText ? `Candidate Resume: ${config.resumeText}` : '';
  const prompt = INTERVIEWER_SYSTEM_PROMPT
    .replace('{role}', config.role)
    .replace('{category}', config.category)
    .replace('{type}', config.type)
    .replace('{experience}', config.experience)
    .replace('{companyType}', config.companyType)
    .replace('{resumeContext}', resumeContext);

  const apiKey = import.meta.env.VITE_API_KEY;
  if (!apiKey || apiKey === 'MISSING_API_KEY') {
    // Free Mock AI Mode
    await new Promise(resolve => setTimeout(resolve, 1500));
    return `Hello! I'm your simulated AI Interviewer. I see you're applying for the ${config.role} position at a ${config.companyType} company. Could you start by introducing yourself and highlighting your relevant experience?`;
  }

  const response = await getAI().models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  return response.text;
};

export const getNextQuestion = async (config: InterviewConfig, chatHistory: ChatTurn[]) => {
  const resumeContext = config.resumeText ? `Candidate Resume: ${config.resumeText}` : '';
  const systemPrompt = INTERVIEWER_SYSTEM_PROMPT
    .replace('{role}', config.role)
    .replace('{category}', config.category)
    .replace('{type}', config.type)
    .replace('{experience}', config.experience)
    .replace('{companyType}', config.companyType)
    .replace('{resumeContext}', resumeContext);

  const contents = chatHistory.map(turn => ({
    role: turn.role === 'interviewer' ? 'model' : 'user',
    parts: [{ text: turn.content }]
  }));

  const apiKey = import.meta.env.VITE_API_KEY;
  if (!apiKey || apiKey === 'MISSING_API_KEY') {
    // Free Mock AI Mode
    await new Promise(resolve => setTimeout(resolve, 1500));
    const mockQuestions = [
      "That's interesting. Can you tell me about a specific time you faced a major challenge in that area and how you overcame it?",
      "I see. How do you prioritize your tasks when dealing with multiple tight deadlines?",
      "Could you elaborate on your experience working with cross-functional teams? What was your specific contribution?",
      "What would you say is your greatest professional achievement so far?",
      "Let's say a project requirements suddenly changed right before launch. How would you handle it?",
      "Thank you for sharing that. Do you have any questions for me about the role or the company?"
    ];
    // Return a question based on turn count
    const qIndex = Math.floor(chatHistory.length / 2) % mockQuestions.length;
    return mockQuestions[qIndex];
  }

  // Add system instruction as the first user message if needed, or better, use config.
  const response = await getAI().models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: contents as any,
    config: {
      systemInstruction: systemPrompt
    }
  });

  return response.text;
};

const evaluationSchema = {
  type: Type.OBJECT,
  properties: {
    domainKnowledge: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    problemSolving: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    logicalThinking: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    communication: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    clarityStructure: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    confidence: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    tone: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    behavioralSTAR: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    decisionMaking: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    culturalFit: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    timeManagement: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    ethicalReasoning: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    leadership: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    technicalAccuracy: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    creativityInnovation: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING }, suggestion: { type: Type.STRING } } },
    overallScore: { type: Type.NUMBER },
    recruiterSummary: { type: Type.STRING }
  },
  required: ['overallScore', 'recruiterSummary']
};

export const evaluateInterview = async (config: InterviewConfig, chatHistory: ChatTurn[]): Promise<InterviewEvaluation> => {
  const transcript = chatHistory.map(turn => `${turn.role.toUpperCase()}: ${turn.content}`).join('\n\n');
  
  const apiKey = import.meta.env.VITE_API_KEY;
  if (!apiKey || apiKey === 'MISSING_API_KEY') {
    // Free Mock AI Mode
    await new Promise(resolve => setTimeout(resolve, 2500));
    return {
      domainKnowledge: { score: 8, feedback: "Demonstrated strong foundational knowledge of core concepts.", suggestion: "Continue to explore advanced edge cases." },
      problemSolving: { score: 7, feedback: "Good analytical approach to the scenarios presented.", suggestion: "Try to structure solutions more clearly." },
      logicalThinking: { score: 8, feedback: "Clear and logical progression of ideas.", suggestion: "None." },
      communication: { score: 9, feedback: "Excellent articulation and clarity.", suggestion: "Maintain this level of communication." },
      clarityStructure: { score: 8, feedback: "Responses were well structured.", suggestion: "None." },
      confidence: { score: 8, feedback: "Spoke with good confidence.", suggestion: "None." },
      tone: { score: 9, feedback: "Highly professional.", suggestion: "None." },
      behavioralSTAR: { score: 7, feedback: "Used STAR method mostly effectively.", suggestion: "Ensure the 'Result' section is always quantifiable." },
      decisionMaking: { score: 8, feedback: "Good rationale provided for choices.", suggestion: "None." },
      culturalFit: { score: 9, feedback: "Excellent alignment with company values.", suggestion: "None." },
      timeManagement: { score: 8, feedback: "Concise answers.", suggestion: "None." },
      ethicalReasoning: { score: 9, feedback: "Strong ethical compass demonstrated.", suggestion: "None." },
      leadership: { score: 7, feedback: "Showed good initiative.", suggestion: "None." },
      technicalAccuracy: { score: 8, feedback: "Technically sound responses.", suggestion: "None." },
      creativityInnovation: { score: 7, feedback: "Standard but effective approaches.", suggestion: "Think outside the box more." },
      overallScore: 8.0,
      recruiterSummary: "A very strong candidate who communicated effectively and demonstrated solid problem-solving skills. Would highly recommend moving forward to the next round."
    } as any;
  }

  const response = await getAI().models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: [{ 
      role: 'user', 
      parts: [{ text: `Evaluate this interview transcript for a ${config.role} position:\n\n${transcript}` }] 
    }],
    config: {
      systemInstruction: EVALUATOR_SYSTEM_PROMPT,
      responseMimeType: 'application/json',
      responseSchema: evaluationSchema as any
    }
  });

  return JSON.parse(response.text || '{}');
};
