import React from 'react';
import { ShoppingBag, Flame, DollarSign, Tag, Clock, Activity } from 'lucide-react';
import './ResultComponents.css';

export const MenuList = ({ menus }) => {
  if (!menus || menus.length === 0) {
    return <div className="result-empty">Tidak ada menu ditemukan.</div>;
  }

  console.log('MenuList - menus:', menus);

  return (
    <div className="result-component">
      <h4>📋 Daftar Menu ({menus.length})</h4>
      <div className="menu-grid">
        {menus.map((menu, index) => {
          // Handle ingredients - could be array or string
          let ingredientsDisplay = '';
          if (menu.ingredients) {
            if (Array.isArray(menu.ingredients)) {
              ingredientsDisplay = menu.ingredients.join(', ');
            } else {
              ingredientsDisplay = menu.ingredients;
            }
          }

          return (
            <div key={menu.menu_id || menu.id || index} className="menu-card">
              <div className="menu-header">
                <h5>{menu.name}</h5>
                <span className="menu-category">{menu.category}</span>
              </div>
              <div className="menu-details">
                <div className="menu-info">
                  <DollarSign size={16} />
                  <span>Rp {menu.price?.toLocaleString('id-ID') || 'N/A'}</span>
                </div>
                <div className="menu-info">
                  <Flame size={16} />
                  <span>{menu.calories || 0} kcal</span>
                </div>
              </div>
              {menu.description && (
                <p className="menu-description">{menu.description}</p>
              )}
              {ingredientsDisplay && (
                <div className="menu-ingredients">
                  <Tag size={14} />
                  <span>{ingredientsDisplay}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const GeneratedMenuResult = ({ result }) => {
  if (!result) return null;

  console.log('GeneratedMenuResult - result:', result);

  return (
    <div className="result-component">
      <h4>✨ Menu Berhasil Digenerate!</h4>
      <div className="generated-info">
        <p><strong>Prompt:</strong> {result.prompt || 'N/A'}</p>
        <p><strong>Jumlah:</strong> {result.count || 0} menu</p>
        {result.generated_at && (
          <p><strong>Waktu:</strong> {new Date(result.generated_at).toLocaleString('id-ID')}</p>
        )}
      </div>
      {result.menus && result.menus.length > 0 ? (
        <>
          <h5 style={{ marginTop: '15px', color: '#4a5568' }}>Menu yang Digenerate:</h5>
          <MenuList menus={result.menus} />
        </>
      ) : (
        <div className="result-empty" style={{ marginTop: '10px' }}>
          ⚠️ Tidak ada menu yang digenerate. Coba dengan prompt yang berbeda.
        </div>
      )}
    </div>
  );
};

export const CalorieResult = ({ result }) => {
  if (!result) return null;

  return (
    <div className="result-component">
      <h4>🔥 Hasil Perhitungan Kalori</h4>
      <div className="calorie-summary">
        <div className="calorie-card">
          <ShoppingBag size={24} />
          <div>
            <span className="label">Makanan</span>
            <span className="value">{result.food_items}</span>
          </div>
        </div>
        <div className="calorie-card">
          <Flame size={24} />
          <div>
            <span className="label">Total Kalori</span>
            <span className="value">{result.total_calories} kcal</span>
          </div>
        </div>
        <div className="calorie-card">
          <Activity size={24} />
          <div>
            <span className="label">Berat Badan</span>
            <span className="value">{result.user_weight} kg</span>
          </div>
        </div>
        <div className="calorie-card">
          <Clock size={24} />
          <div>
            <span className="label">Target Waktu</span>
            <span className="value">{result.target_time} menit</span>
          </div>
        </div>
      </div>
      
      {result.exercise_recommendations && result.exercise_recommendations.length > 0 && (
        <div className="exercise-recommendations">
          <h5>💪 Rekomendasi Olahraga</h5>
          <p className="exercise-intro">
            Berikut adalah rekomendasi olahraga untuk membakar kalori yang Anda konsumsi:
          </p>
          <div className="exercise-grid">
            {result.exercise_recommendations.map((exercise, index) => {
              console.log('Exercise data:', exercise);
              
              // Support multiple field name variations
              const exerciseName = exercise.exercise || exercise.name || 'Unknown Exercise';
              const duration = exercise.duration || exercise.duration_minutes || 0;
              const caloriesBurned = exercise.calories_burned || exercise.calories || 0;
              const intensity = exercise.intensity || 'moderate';
              const description = exercise.description || exercise.tips || '';
              
              return (
                <div key={index} className="exercise-card">
                  <div className="exercise-header">
                    <h6>{exerciseName}</h6>
                    <span className={`intensity-badge ${intensity}`}>
                      {intensity === 'low' ? '🟢 Ringan' : 
                       intensity === 'high' ? '🔴 Berat' : 
                       '🟡 Sedang'}
                    </span>
                  </div>
                  
                  <div className="exercise-stats">
                    <div className="stat-item">
                      <div className="stat-icon">⏱️</div>
                      <div className="stat-content">
                        <span className="stat-label">Durasi</span>
                        <span className="stat-value">{duration} menit</span>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-icon">🔥</div>
                      <div className="stat-content">
                        <span className="stat-label">Kalori Terbakar</span>
                        <span className="stat-value">{caloriesBurned} kcal</span>
                      </div>
                    </div>
                  </div>
                  
                  {description && (
                    <p className="exercise-description">{description}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {result.calculated_at && (
        <p className="timestamp">
          Dihitung pada: {new Date(result.calculated_at).toLocaleString('id-ID')}
        </p>
      )}
    </div>
  );
};

export const RecommendationResult = ({ result }) => {
  if (!result) return null;

  return (
    <div className="result-component">
      <h4>💡 Rekomendasi Menu Untuk Anda</h4>
      {result.preferences && (
        <div className="recommendation-info">
          <p><strong>Preferensi Anda:</strong> {result.preferences}</p>
        </div>
      )}
      {result.recommendations && result.recommendations.length > 0 ? (
        <MenuList menus={result.recommendations} />
      ) : (
        <div className="result-empty">Tidak ada rekomendasi yang sesuai.</div>
      )}
    </div>
  );
};

export const StatisticsResult = ({ stats, type }) => {
  if (!stats) return null;

  return (
    <div className="result-component">
      <h4>📊 Statistik {type}</h4>
      <div className="stats-grid">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="stat-card">
            <span className="stat-label">
              {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </span>
            <span className="stat-value">
              {typeof value === 'number' ? value.toLocaleString('id-ID') : value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ErrorResult = ({ error }) => {
  return (
    <div className="result-component error">
      <h4>❌ Terjadi Kesalahan</h4>
      <p>{error}</p>
    </div>
  );
};

export const SuccessResult = ({ message }) => {
  return (
    <div className="result-component success">
      <h4>✅ Berhasil!</h4>
      <p>{message}</p>
    </div>
  );
};
