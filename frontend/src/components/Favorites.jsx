import React from 'react'

function Favorites({ recipes, onRecipeClick, onToggleFavorite }) {
  return (
    <div className="favorites-section">
      <h2>❤️ 我的收藏</h2>
      
      {recipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💝</div>
          <p>还没有收藏的菜谱，快去收藏一些吧！</p>
        </div>
      ) : (
        <div className="favorites-list">
          {recipes.map(recipe => (
            <div
              key={recipe.id}
              className="recipe-card"
              onClick={() => onRecipeClick(recipe)}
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
                  ❤️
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

              <div className="ingredients-preview">
                <strong>食材：</strong>
                {recipe.ingredients.map(ing => ing.name).join('、')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites
