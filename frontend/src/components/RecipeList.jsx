import React from 'react'

function RecipeList({ recipes, selectedRecipes, favorites, onRecipeClick, onRecipeToggle, onToggleFavorite, onCalculateNutrition, onGenerateShoppingList }) {
  return (
    <div className="section">
      <h2>🍽️ 推荐菜谱</h2>
      
      {recipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🍳</div>
          <p>暂无推荐菜谱，请选择食材</p>
        </div>
      ) : (
        <div className="recipe-list">
          {recipes.map(recipe => (
          <div
            key={recipe.id}
            className={`recipe-card ${selectedRecipes.includes(recipe.id) ? 'selected' : ''}`}
            onClick={() => onRecipeToggle(recipe.id)}
          >
            <div className="recipe-header">
              <h3>{recipe.name}</h3>
              <button
                className="favorite-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleFavorite(recipe.id)
                }}
              >
                {favorites.includes(recipe.id) ? '❤️' : '🤍'}
              </button>
            </div>
            
            <div className="recipe-meta">
              <span className={`difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
              <span>⏱️ {recipe.cookTime}分钟</span>
              <span>👥 {recipe.servings}人份</span>
            </div>
            
            <p className="recipe-description">{recipe.description}</p>
            
            <div className="recipe-tags">
              {recipe.tags.map((tag, idx) => (
                <span key={idx} className="tag">{tag}</span>
              ))}
            </div>

            {recipe.allergens && recipe.allergens.length > 0 && (
              <div style={{ marginTop: '10px', fontSize: '0.85rem', color: '#dc3545' }}>
                ⚠️ 含有过敏原：{recipe.allergens.join('、')}
              </div>
            )}

            <div className="ingredients-preview">
              <strong>食材：</strong>
              {recipe.ingredients.map(ing => ing.name).join('、')}
            </div>

            <button
              style={{
                marginTop: '12px',
                padding: '8px 16px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '0.85rem'
              }}
              onClick={(e) => {
                e.stopPropagation()
                onRecipeClick(recipe)
              }}
            >
              查看详情 →
            </button>
          </div>
        ))}
        </div>
      )}

      {selectedRecipes.length > 0 && (
        <div className="selected-summary">
          <h4>已选择 {selectedRecipes.length} 道菜</h4>
          <p>{selectedRecipes.map(id => recipes.find(r => r.id === id)?.name).filter(Boolean).join('、')}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button 
              className="calculate-btn" 
              onClick={onCalculateNutrition}
              style={{ flex: 1, margin: 0 }}
            >
              📊 计算营养
            </button>
            <button 
              className="calculate-btn" 
              onClick={onGenerateShoppingList}
              style={{ 
                flex: 1, 
                margin: 0,
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)'
              }}
            >
              🛒 生成购物清单
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default RecipeList
