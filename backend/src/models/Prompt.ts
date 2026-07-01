import mongoose, { Document, Schema } from 'mongoose';

export interface IPrompt extends Document {
  originalText: string;
  enhancedText: string;
  technique: string; // e.g., 'chain-of-thought', 'role-based', 'few-shot'
  createdAt: Date;
}

const PromptSchema: Schema = new Schema({
  originalText: { type: String, required: true },
  enhancedText: { type: String, required: true },
  technique: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IPrompt>('Prompt', PromptSchema);
