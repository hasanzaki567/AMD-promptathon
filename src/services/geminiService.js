const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function loadPolicies() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/policies.json'), 'utf-8'));
  } catch {
    return {};
  }
}

async function answerQuery(question, context = {}) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const policies = loadPolicies();

  const systemContext = `You are ShopSense AI, a helpful retail customer assistant.
Store Policies: ${JSON.stringify(policies)}
User Context: ${JSON.stringify(context)}
Rules:
- Be polite, empathetic, and solution-oriented
- Never fabricate order statuses or delivery dates
- For shipping: say orders arrive in 3-5 business days
- End every response with: "Is there anything else I can help you with?"
- Keep responses under 150 words`;

  const result = await model.generateContent(`${systemContext}\n\nCustomer Question: ${question}`);
  return result.response.text();
}

module.exports = { answerQuery };
