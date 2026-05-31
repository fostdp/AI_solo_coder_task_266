import React from 'react'

function RecipeDetail({ recipe, onBack, isFavorite, onToggleFavorite }) {
  return (
    <div className="section">
      <div className="recipe-detail-header">
        <h2>{recipe.name}</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="favorite-btn"
            onClick={onToggleFavorite}
            style={{ fontSize: '2rem' }}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
          <button className="back-btn" onClick={onBack}>
            ← 返回列表
          </button>
        </div>
      </div>

      <div className="recipe-info">
        <span className="info-item">
          <span className={`difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
        </span>
        <span className="info-item">⏱️ {recipe.cookTime} 分钟</span>
        <span className="info-item">👥 {recipe.servings} 人份</span>
      </div>

      <p style={{ color: '#666', marginBottom: '25px', fontSize: '1.1rem' }}>
        {recipe.description}
      </p>

      {recipe.allergens && recipe.allergens.length > 0 && (
        <div style={{
          padding: '15px',
          background: '#fff3cd',
          borderLeft: '4px solid #ffc107',
          borderRadius: '8px',
          marginBottom: '25px'
        }}>
          <strong style={{ color: '#856404' }}>⚠️ 过敏原警告：</strong>
          <span style={{ color: '#856404', marginLeft: '8px' }}>
            本菜品含有 {recipe.allergens.join('、')}
          </span>
        </div>
      )}

      {recipe.videoUrl && (
        <div style={{
          padding: '20px',
          background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
          borderRadius: '12px',
          marginBottom: '25px',
          borderLeft: '4px solid #667eea'
        }}>
          <h4 style={{ color: '#333', marginBottom: '10px' }}>🎬 教学视频</h4>
          <a 
            href={recipe.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#667eea',
              textDecoration: 'none',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            点击查看详细制作视频教程 →
          </a>
        </div>
      )}

      <div className="recipe-section">
        <h3>🥬 所需食材</h3>
        <div className="ingredient-list">
          {recipe.ingredients.map((ing, idx) => (
            <div key={idx} className="ingredient-list-item">
              <span>{ing.name}</span>
              <span style={{ color: '#667eea', fontWeight: '600' }}>
                {ing.quantity} {ing.unit}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="recipe-section">
        <h3>👨‍🍳 烹饪步骤</h3>
        <div className="steps-list">
          {recipe.steps.map((step, idx) => (
            <div key={idx} className="step-item">
              <div className="step-number">{idx + 1}</div>
              <div className="step-text">{step}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="recipe-section">
        <h3>🏷️ 标签</h3>
        <div className="recipe-tags">
          {recipe.tags.map((tag, idx) => (
            <span key={idx} className="tag" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RecipeDetail
