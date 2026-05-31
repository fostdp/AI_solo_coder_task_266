import React, { useState, useEffect } from 'react'
import IngredientSelector from './components/IngredientSelector'
import RecipeList from './components/RecipeList'
import RecipeDetail from './components/RecipeDetail'
import NutritionAnalysis from './components/NutritionAnalysis'
import Favorites from './components/Favorites'
import ShoppingList from './components/ShoppingList'
import MealPlans from './components/MealPlans'

const API_BASE = 'http://localhost:3001/api'

function App() {
  const [ingredients, setIngredients] = useState([])
  const [selectedIngredients, setSelectedIngredients] = useState([])
  const [recipes, setRecipes] = useState([])
  const [selectedRecipes, setSelectedRecipes] = useState([])
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [nutritionData, setNutritionData] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [activeTab, setActiveTab] = useState('home')
  const [excludeAllergens, setExcludeAllergens] = useState([])
  const [allAllergens, setAllAllergens] = useState([])
  const [mealPlans, setMealPlans] = useState([])
  const [shoppingList, setShoppingList] = useState(null)

  useEffect(() => {
    fetchIngredients()
    fetchRecipes()
    fetchFavorites()
    fetchAllergens()
    fetchMealPlans()
  }, [])

  const fetchIngredients = async () => {
    try {
      const response = await fetch(`${API_BASE}/ingredients`)
      const data = await response.json()
      setIngredients(data)
    } catch (error) {
      console.error('Error fetching ingredients:', error)
    }
  }

  const fetchAllergens = async () => {
    try {
      const response = await fetch(`${API_BASE}/ingredients/allergens`)
      const data = await response.json()
      setAllAllergens(data)
    } catch (error) {
      console.error('Error fetching allergens:', error)
    }
  }

  const fetchRecipes = async () => {
    try {
      const response = await fetch(`${API_BASE}/recipes`)
      const data = await response.json()
      setRecipes(data)
    } catch (error) {
      console.error('Error fetching recipes:', error)
    }
  }

  const fetchMealPlans = async () => {
    try {
      const response = await fetch(`${API_BASE}/meal-plans`)
      const data = await response.json()
      setMealPlans(data)
    } catch (error) {
      console.error('Error fetching meal plans:', error)
    }
  }

  const fetchFavorites = async () => {
    try {
      const response = await fetch(`${API_BASE}/favorites`)
      const data = await response.json()
      setFavorites(data.map(r => r.id))
    } catch (error) {
      console.error('Error fetching favorites:', error)
    }
  }

  const handleIngredientSelect = async (ingredientName) => {
    const newSelected = selectedIngredients.includes(ingredientName)
      ? selectedIngredients.filter(i => i !== ingredientName)
      : [...selectedIngredients, ingredientName]
    
    setSelectedIngredients(newSelected)

    try {
      const response = await fetch(`${API_BASE}/recipes/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedIngredients: newSelected, excludeAllergens })
      })
      const data = await response.json()
      setRecipes(data)
    } catch (error) {
      console.error('Error getting recommendations:', error)
    }
  }

  const handleAllergenToggle = async (allergen) => {
    const newAllergens = excludeAllergens.includes(allergen)
      ? excludeAllergens.filter(a => a !== allergen)
      : [...excludeAllergens, allergen]
    
    setExcludeAllergens(newAllergens)

    try {
      const response = await fetch(`${API_BASE}/recipes/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedIngredients, excludeAllergens: newAllergens })
      })
      const data = await response.json()
      setRecipes(data)
    } catch (error) {
      console.error('Error getting recommendations:', error)
    }
  }

  const handleRecipeSelect = (recipe) => {
    setSelectedRecipe(recipe)
  }

  const handleRecipeToggle = (recipeId) => {
    setSelectedRecipes(prev => 
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  const handleToggleFavorite = async (recipeId) => {
    try {
      if (favorites.includes(recipeId)) {
        await fetch(`${API_BASE}/favorites/${recipeId}`, { method: 'DELETE' })
        setFavorites(prev => prev.filter(id => id !== recipeId))
      } else {
        await fetch(`${API_BASE}/favorites`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ recipeId })
        })
        setFavorites(prev => [...prev, recipeId])
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  const calculateNutrition = async () => {
    try {
      const response = await fetch(`${API_BASE}/meal/nutrition`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipeIds: selectedRecipes })
      })
      const data = await response.json()
      setNutritionData(data)
    } catch (error) {
      console.error('Error calculating nutrition:', error)
    }
  }

  const generateShoppingList = async (recipeIds = selectedRecipes) => {
    try {
      const response = await fetch(`${API_BASE}/shopping-list`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipeIds })
      })
      const data = await response.json()
      setShoppingList(data)
      setActiveTab('shopping')
    } catch (error) {
      console.error('Error generating shopping list:', error)
    }
  }

  const generatePlanShoppingList = async (planId) => {
    try {
      const response = await fetch(`${API_BASE}/meal-plans/${planId}/shopping-list`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await response.json()
      setShoppingList(data)
      setActiveTab('shopping')
    } catch (error) {
      console.error('Error generating plan shopping list:', error)
    }
  }

  const goBack = () => {
    setSelectedRecipe(null)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🍳 智能菜谱生成与营养分析</h1>
        <p>选择冰箱里的食材，AI为你推荐美味菜谱</p>
        <nav className="nav">
          <button 
            className={activeTab === 'home' ? 'active' : ''}
            onClick={() => setActiveTab('home')}
          >
            🏠 首页
          </button>
          <button 
            className={activeTab === 'plans' ? 'active' : ''}
            onClick={() => setActiveTab('plans')}
          >
            📅 饮食计划
          </button>
          <button 
            className={activeTab === 'shopping' ? 'active' : ''}
            onClick={() => setActiveTab('shopping')}
          >
            🛒 购物清单
          </button>
          <button 
            className={activeTab === 'favorites' ? 'active' : ''}
            onClick={() => setActiveTab('favorites')}
          >
            ❤️ 收藏 ({favorites.length})
          </button>
        </nav>
      </header>

      {activeTab === 'home' && (
        <>
          {selectedRecipe ? (
            <RecipeDetail 
              recipe={selectedRecipe} 
              onBack={goBack}
              isFavorite={favorites.includes(selectedRecipe.id)}
              onToggleFavorite={() => handleToggleFavorite(selectedRecipe.id)}
            />
          ) : (
            <div className="main-content">
              <IngredientSelector
                ingredients={ingredients}
                selectedIngredients={selectedIngredients}
                onSelect={handleIngredientSelect}
                allAllergens={allAllergens}
                excludeAllergens={excludeAllergens}
                onAllergenToggle={handleAllergenToggle}
              />
              <RecipeList
                recipes={recipes}
                selectedRecipes={selectedRecipes}
                favorites={favorites}
                onRecipeClick={handleRecipeSelect}
                onRecipeToggle={handleRecipeToggle}
                onToggleFavorite={handleToggleFavorite}
                onCalculateNutrition={calculateNutrition}
                onGenerateShoppingList={generateShoppingList}
              />
            </div>
          )}

          {nutritionData && !selectedRecipe && (
            <NutritionAnalysis nutritionData={nutritionData} />
          )}
        </>
      )}

      {activeTab === 'favorites' && (
        <Favorites
          recipes={recipes.filter(r => favorites.includes(r.id))}
          onRecipeClick={handleRecipeSelect}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {activeTab === 'plans' && (
        <MealPlans
          mealPlans={mealPlans}
          recipes={recipes}
          onGenerateShoppingList={generatePlanShoppingList}
        />
      )}

      {activeTab === 'shopping' && (
        <ShoppingList shoppingList={shoppingList} />
      )}
    </div>
  )
}

export default App
