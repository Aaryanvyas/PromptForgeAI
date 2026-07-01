import { Router } from 'express';
import { enhancePrompt, executePrompt } from '../services/ai.service';
import Prompt from '../models/Prompt';

const router = Router();

// Endpoint to enhance a prompt
router.post('/enhance', async (req, res) => {
  try {
    const { originalText, technique } = req.body;
    
    if (!originalText) {
      res.status(400).json({ error: 'Original text is required' });
      return;
    }

    const enhancedText = await enhancePrompt(originalText, technique || 'structured');
    
    // Save to database if connected
    try {
        const promptRecord = new Prompt({
            originalText,
            enhancedText,
            technique: technique || 'structured'
        });
        await promptRecord.save();
    } catch (dbError) {
        console.warn('Could not save to database, continuing anyway.');
    }

    res.json({ originalText, enhancedText, technique });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

// Endpoint to execute and compare prompts
router.post('/execute', async (req, res) => {
    try {
      const { prompt } = req.body;
      
      if (!prompt) {
        res.status(400).json({ error: 'Prompt is required' });
        return;
      }
  
      const output = await executePrompt(prompt);
      res.json({ prompt, output });
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
});

// Endpoint to get prompt history
router.get('/history', async (req, res) => {
    try {
        const history = await Prompt.find().sort({ createdAt: -1 }).limit(20);
        res.json(history);
    } catch (error) {
        // Fallback to mock history if DB is not connected
        res.json([
            {
                _id: "mock1",
                originalText: "Write a blog post about AI.",
                enhancedText: "You are an expert AI copywriter. Please think step-by-step to write an engaging blog post about the future of Artificial Intelligence, focusing on its impact on daily life.",
                technique: "chain-of-thought",
                createdAt: new Date().toISOString()
            },
            {
                _id: "mock2",
                originalText: "Explain quantum computing.",
                enhancedText: "Act as a renowned physics professor. Explain the core concepts of quantum computing (superposition and entanglement) to a bright high school student.",
                technique: "role-based",
                createdAt: new Date(Date.now() - 86400000).toISOString()
            }
        ]);
    }
});

export default router;
