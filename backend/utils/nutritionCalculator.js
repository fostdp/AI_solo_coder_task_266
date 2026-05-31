const ingredients = require('../data/ingredients');

function normalizeString(str) {
  return str.trim().toLowerCase().replace(/\s+/g, '');
}

function calculateRecipeNutrition(recipeIngredients) {
  const nutrition = {
    calories: 0,
    protein: 0,
    fat: 0,
    carbs: 0,
    fiber: 0,
    sugar: 0
  };

  const ingredientQuantities = {};

  recipeIngredients.forEach(ing => {
    const normalizedName = normalizeString(ing.name);
    const ingredientData = ingredients.find(i => normalizeString(i.name) === normalizedName);
    
    if (ingredientData) {
      if (!ingredientQuantities[normalizedName]) {
        ingredientQuantities[normalizedName] = {
          data: ingredientData,
          quantity: 0
        };
      }
      ingredientQuantities[normalizedName].quantity += ing.quantity;
    }
  });

  Object.values(ingredientQuantities).forEach(({ data, quantity }) => {
    const multiplier = quantity / 100;
    nutrition.calories += data.nutrition.calories * multiplier;
    nutrition.protein += data.nutrition.protein * multiplier;
    nutrition.fat += data.nutrition.fat * multiplier;
    nutrition.carbs += data.nutrition.carbs * multiplier;
    nutrition.fiber += data.nutrition.fiber * multiplier;
    nutrition.sugar += data.nutrition.sugar * multiplier;
  });

  return {
    calories: Math.round(nutrition.calories),
    protein: Math.round(nutrition.protein * 10) / 10,
    fat: Math.round(nutrition.fat * 10) / 10,
    carbs: Math.round(nutrition.carbs * 10) / 10,
    fiber: Math.round(nutrition.fiber * 10) / 10,
    sugar: Math.round(nutrition.sugar * 10) / 10
  };
}

function calculateMealNutrition(selectedRecipes) {
  const totalNutrition = {
    calories: 0,
    protein: 0,
    fat: 0,
    carbs: 0,
    fiber: 0,
    sugar: 0
  };

  const processedRecipeIds = new Set();

  selectedRecipes.forEach(recipe => {
    if (!processedRecipeIds.has(recipe.id)) {
      const recipeNutrition = calculateRecipeNutrition(recipe.ingredients);
      totalNutrition.calories += recipeNutrition.calories;
      totalNutrition.protein += recipeNutrition.protein;
      totalNutrition.fat += recipeNutrition.fat;
      totalNutrition.carbs += recipeNutrition.carbs;
      totalNutrition.fiber += recipeNutrition.fiber;
      totalNutrition.sugar += recipeNutrition.sugar;
      processedRecipeIds.add(recipe.id);
    }
  });

  return {
    calories: Math.round(totalNutrition.calories),
    protein: Math.round(totalNutrition.protein * 10) / 10,
    fat: Math.round(totalNutrition.fat * 10) / 10,
    carbs: Math.round(totalNutrition.carbs * 10) / 10,
    fiber: Math.round(totalNutrition.fiber * 10) / 10,
    sugar: Math.round(totalNutrition.sugar * 10) / 10
  };
}

module.exports = { calculateRecipeNutrition, calculateMealNutrition };
