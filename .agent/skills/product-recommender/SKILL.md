---
name: product-recommender
description: Recommends products to customers based on browsing history, purchase patterns, preferences, budget, and category. Use when user asks for suggestions, "what should I buy", wants personalized shopping help, or needs product matching.
---

# Product Recommendation Skill

## Goal
Generate personalized, ranked product recommendations using user context and the local product catalog.

## Steps
1. Extract user preferences: category, budget, brand preference, rating requirement
2. Load product catalog from /data/products.json
3. Filter by: category match, price within budget, inStock = true
4. Score each match: category(40%) + price fit(30%) + rating(20%) + brand(10%)
5. Return top 3 with reasons

## Rules
- Never recommend out-of-stock items (inStock: false)
- Always explain WHY each item is recommended in one sentence
- If budget not mentioned, ask before recommending
- Format output as a numbered list with name, price, rating, reason

## Example
Input: "I want a phone under ₹15000 with good camera"
Output: Filter phones by price <= 15000, sort by rating, explain camera specs match
