const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const ingredients = require('./data/ingredients');
const recipes = require('./data/recipes');
const mealPlans = require('./data/mealPlans');
const { calculateRecipeNutrition, calculateMealNutrition } = require('./utils/nutritionCalculator');

function normalizeString(str) {
  return str.trim().toLowerCase().replace(/\s+/g, '');
}

function fuzzyMatch(input, target, threshold = 0.7) {
  const normalizedInput = normalizeString(input);
  const normalizedTarget = normalizeString(target);
  
  if (normalizedInput === normalizedTarget) return true;
  
  if (normalizedTarget.includes(normalizedInput) || normalizedInput.includes(normalizedTarget)) {
    return true;
  }
  
  let matches = 0;
  for (const char of normalizedInput) {
    if (normalizedTarget.includes(char)) matches++;
  }
  
  return matches / Math.max(normalizedInput.length, normalizedTarget.length) >= threshold;
}

function findMatchingIngredient(input) {
  const exactMatch = ingredients.find(i => normalizeString(i.name) === normalizeString(input));
  if (exactMatch) return exactMatch;
  
  const fuzzyMatches = ingredients.filter(i => fuzzyMatch(input, i.name));
  if (fuzzyMatches.length > 0) {
    return fuzzyMatches.sort((a, b) => {
      const aMatch = normalizeString(a.name).includes(normalizeString(input)) ? 1 : 0;
      const bMatch = normalizeString(b.name).includes(normalizeString(input)) ? 1 : 0;
      return bMatch - aMatch;
    })[0];
  }
  
  return null;
}

function normalizeAllergen(allergen) {
  return allergen.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

function safeAllergenIncludes(allergenList, target) {
  if (!allergenList || !Array.isArray(allergenList)) return false;
  const normalizedTarget = normalizeAllergen(target);
  return allergenList.some(a => normalizeAllergen(a) === normalizedTarget);
}

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

let favorites = [];

app.get('/api/ingredients', (req, res) => {
  res.json(ingredients);
});

app.get('/api/ingredients/allergens', (req, res) => {
  const allAllergens = [...new Set(ingredients.flatMap(i => i.allergens || []))];
  res.json(allAllergens);
});

app.get('/api/recipes', (req, res) => {
  const { excludeAllergens } = req.query;
  
  let filteredRecipes = recipes;
  
  if (excludeAllergens) {
    const allergenList = excludeAllergens.split(',');
    filteredRecipes = recipes.filter(recipe => {
      return !allergenList.some(allergen => safeAllergenIncludes(recipe.allergens, allergen));
    });
  }
  
  res.json(filteredRecipes);
});

app.post('/api/recipes/recommend', (req, res) => {
  const { selectedIngredients, excludeAllergens = [] } = req.body;
  
  let recommendedRecipes = recipes;
  
  if (excludeAllergens.length > 0) {
    recommendedRecipes = recommendedRecipes.filter(recipe => {
      return !excludeAllergens.some(allergen => safeAllergenIncludes(recipe.allergens, allergen));
    });
  }
  
  if (!selectedIngredients || selectedIngredients.length === 0) {
    return res.json(recommendedRecipes);
  }

  const matchedIngredientNames = selectedIngredients
    .map(ing => findMatchingIngredient(ing))
    .filter(Boolean)
    .map(i => i.name);

  recommendedRecipes = recommendedRecipes.filter(recipe => {
    const recipeIngredientNames = recipe.ingredients.map(ing => ing.name);
    const matchCount = matchedIngredientNames.filter(ing => 
      recipeIngredientNames.some(name => normalizeString(name) === normalizeString(ing))
    ).length;
    return matchCount >= Math.min(recipe.ingredients.length, 1);
  }).sort((a, b) => {
    const aMatch = a.ingredients.filter(ing => 
      matchedIngredientNames.some(name => normalizeString(name) === normalizeString(ing.name))
    ).length;
    const bMatch = b.ingredients.filter(ing => 
      matchedIngredientNames.some(name => normalizeString(name) === normalizeString(ing.name))
    ).length;
    return bMatch - aMatch;
  });

  res.json(recommendedRecipes);
});

app.get('/api/recipes/:id/nutrition', (req, res) => {
  const recipeId = parseInt(req.params.id);
  const recipe = recipes.find(r => r.id === recipeId);
  
  if (!recipe) {
    return res.status(404).json({ error: 'Recipe not found' });
  }

  const nutrition = calculateRecipeNutrition(recipe.ingredients);
  res.json({ recipe, nutrition });
});

app.post('/api/meal/nutrition', (req, res) => {
  const { recipeIds } = req.body;
  
  if (!recipeIds || recipeIds.length === 0) {
    return res.status(400).json({ error: 'No recipes selected' });
  }

  const uniqueRecipeIds = [...new Set(recipeIds)];
  const selectedRecipes = uniqueRecipeIds.map(id => recipes.find(r => r.id === id)).filter(Boolean);
  const totalNutrition = calculateMealNutrition(selectedRecipes);
  
  res.json({ recipes: selectedRecipes, totalNutrition });
});

app.post('/api/shopping-list', (req, res) => {
  const { recipeIds, servings = {} } = req.body;
  
  if (!recipeIds || recipeIds.length === 0) {
    return res.status(400).json({ error: 'No recipes selected' });
  }

  const uniqueRecipeIds = [...new Set(recipeIds)];
  const shoppingList = {};
  
  uniqueRecipeIds.forEach(recipeId => {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    const servingMultiplier = servings[recipeId] || 1;
    
    recipe.ingredients.forEach(ing => {
      const key = normalizeString(ing.name);
      if (!shoppingList[key]) {
        shoppingList[key] = {
          name: ing.name,
          quantity: 0,
          unit: ing.unit,
          category: ingredients.find(i => normalizeString(i.name) === key)?.category || '其他'
        };
      }
      shoppingList[key].quantity += ing.quantity * servingMultiplier;
    });
  });

  const categorizedList = {};
  Object.values(shoppingList).forEach(item => {
    if (!categorizedList[item.category]) {
      categorizedList[item.category] = [];
    }
    categorizedList[item.category].push(item);
  });

  res.json({ items: Object.values(shoppingList), categorized: categorizedList });
});

app.get('/api/meal-plans', (req, res) => {
  res.json(mealPlans);
});

app.get('/api/meal-plans/:id', (req, res) => {
  const planId = parseInt(req.params.id);
  const plan = mealPlans.find(p => p.id === planId);
  
  if (!plan) {
    return res.status(404).json({ error: 'Meal plan not found' });
  }
  
  res.json(plan);
});

app.post('/api/meal-plans/:id/shopping-list', (req, res) => {
  const planId = parseInt(req.params.id);
  const plan = mealPlans.find(p => p.id === planId);
  
  if (!plan) {
    return res.status(404).json({ error: 'Meal plan not found' });
  }

  const allRecipeIds = [];
  Object.values(plan.plan).forEach(day => {
    Object.values(day).forEach(meal => {
      allRecipeIds.push(meal.recipeId);
    });
  });

  const shoppingList = {};
  const uniqueRecipeIds = [...new Set(allRecipeIds)];
  
  uniqueRecipeIds.forEach(recipeId => {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    recipe.ingredients.forEach(ing => {
      const key = normalizeString(ing.name);
      if (!shoppingList[key]) {
        shoppingList[key] = {
          name: ing.name,
          quantity: 0,
          unit: ing.unit,
          category: ingredients.find(i => normalizeString(i.name) === key)?.category || '其他'
        };
      }
      shoppingList[key].quantity += ing.quantity;
    });
  });

  const categorizedList = {};
  Object.values(shoppingList).forEach(item => {
    if (!categorizedList[item.category]) {
      categorizedList[item.category] = [];
    }
    categorizedList[item.category].push(item);
  });

  res.json({ plan, items: Object.values(shoppingList), categorized: categorizedList });
});

app.get('/api/favorites', (req, res) => {
  const favoriteRecipes = favorites.map(id => recipes.find(r => r.id === id)).filter(Boolean);
  res.json(favoriteRecipes);
});

app.post('/api/favorites', (req, res) => {
  const { recipeId } = req.body;
  
  if (!recipeId) {
    return res.status(400).json({ error: 'Recipe ID is required' });
  }

  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) {
    return res.status(404).json({ error: 'Recipe not found' });
  }

  if (!favorites.includes(recipeId)) {
    favorites.push(recipeId);
  }
  
  res.json({ success: true, favorites });
});

app.delete('/api/favorites/:recipeId', (req, res) => {
  const recipeId = parseInt(req.params.recipeId);
  favorites = favorites.filter(id => id !== recipeId);
  res.json({ success: true, favorites });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
