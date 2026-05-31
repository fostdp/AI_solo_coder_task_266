import React, { useState } from 'react'

function IngredientSelector({ ingredients, selectedIngredients, onSelect, allAllergens, excludeAllergens, onAllergenToggle }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const categories = ['全部', ...new Set(ingredients.map(i => i.category))]

  const filteredIngredients = ingredients.filter(ingredient => {
    const matchesSearch = ingredient.name.includes(searchTerm)
    const matchesCategory = selectedCategory === '全部' || ingredient.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="section">
      <h2>🥬 选择食材</h2>
      
      <input
        type="text"
        className="search-input"
        placeholder="搜索食材..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {allAllergens.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '10px', color: '#333' }}>⚠️ 排除过敏原</h4>
          <div className="category-filter">
            {allAllergens.map(allergen => (
              <button
                key={allergen}
                className={`category-btn ${excludeAllergens.includes(allergen) ? 'active' : ''}`}
                onClick={() => onAllergenToggle(allergen)}
                style={{
                  background: excludeAllergens.includes(allergen) ? '#dc3545' : undefined,
                  borderColor: excludeAllergens.includes(allergen) ? '#dc3545' : undefined
                }}
              >
                {allergen}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="ingredient-grid">
        {filteredIngredients.map(ingredient => (
          <div
            key={ingredient.id}
            className={`ingredient-item ${selectedIngredients.includes(ingredient.name) ? 'selected' : ''}`}
            onClick={() => onSelect(ingredient.name)}
          >
            <div>{ingredient.name}</div>
            <div className="ingredient-category">{ingredient.category}</div>
            {ingredient.allergens && ingredient.allergens.length > 0 && (
              <div style={{ fontSize: '0.7rem', color: '#dc3545', marginTop: '4px' }}>
                ⚠️ {ingredient.allergens.join(', ')}
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedIngredients.length > 0 && (
        <div className="selected-summary">
          <h4>已选择 {selectedIngredients.length} 种食材</h4>
          <p>{selectedIngredients.join('、')}</p>
        </div>
      )}
    </div>
  )
}

export default IngredientSelector
