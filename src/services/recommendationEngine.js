const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function loadProducts() {
  return JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/products.json'), 'utf-8'));
}

function scoreProduct(product, preferences) {
  let score = 0;
  if (preferences.category && product.category.toLowerCase() === preferences.category.toLowerCase()) score += 40;
  if (preferences.maxPrice && product.price <= preferences.maxPrice) score += 30;
  if (preferences.minRating && product.rating >= preferences.minRating) score += 20;
  if (preferences.brand && product.brand.toLowerCase() === preferences.brand.toLowerCase()) score += 10;
  return score;
}

async function getRecommendations(preferences) {
  const products = loadProducts();
  const available = products.filter(p => p.inStock);

  const scored = available
    .map(p => ({ ...p, score: scoreProduct(p, preferences) }))
    .filter(p => {
      if (preferences.maxPrice && p.price > preferences.maxPrice) return false;
      if (preferences.category && p.category.toLowerCase() !== preferences.category.toLowerCase()) return false;
      return true;
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length === 0) {
    return [{ message: 'No products match your criteria. Try adjusting your budget or category.' }];
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const enriched = await Promise.all(scored.map(async (product) => {
    const prompt = `In one sentence, explain why this product suits someone with these preferences: ${JSON.stringify(preferences)}. Product: ${product.name}, ₹${product.price}, Rating: ${product.rating}/5`;
    const result = await model.generateContent(prompt);
    return { ...product, reason: result.response.text().trim() };
  }));

  return enriched;
}

module.exports = { getRecommendations };
