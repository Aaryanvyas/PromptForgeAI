import { GoogleGenAI } from '@google/genai';

// AI Service to interact with Gemini API
export const enhancePrompt = async (prompt: string, technique: string): Promise<string> => {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    // Return a mocked response for now if no API key is provided
    return `[Mocked ${technique} Enhancement]\n\nOriginal: ${prompt}\n\nEnhanced version would appear here if the Gemini API key was configured.`;
  }

  const ai = new GoogleGenAI({ apiKey });

  let systemPrompt = '';
  switch (technique) {
    case 'chain-of-thought':
      systemPrompt = 'You are an expert prompt engineer. Enhance the following prompt by applying the chain-of-thought technique. Make it ask the LLM to think step-by-step before answering.';
      break;
    case 'role-based':
      systemPrompt = 'You are an expert prompt engineer. Enhance the following prompt by assigning a specific expert role to the LLM relevant to the task.';
      break;
    case 'few-shot':
      systemPrompt = 'You are an expert prompt engineer. Enhance the following prompt by providing a structure for few-shot examples (leave placeholders for the user to fill in examples).';
      break;
    default:
      systemPrompt = 'You are an expert prompt engineer. Enhance the following prompt to be more clear, specific, and structured.';
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `${systemPrompt}\n\nPrompt to enhance: "${prompt}"` }] }
      ]
    });
    return response.text || 'Error generating enhanced prompt';
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to enhance prompt with Gemini AI');
  }
};

export const executePrompt = async (prompt: string): Promise<string> => {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return `[Mocked Execution Result]\n\nOutput for: ${prompt}`;
    }
  
    const ai = new GoogleGenAI({ apiKey });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      return response.text || 'Error generating response';
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error('Failed to execute prompt with Gemini AI');
    }
};
