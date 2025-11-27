import React, { useState } from 'react';
import './FormComponents.css';

export const MenuForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    calories: '',
    description: '',
    ingredients: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert ingredients string to array
    const ingredientsArray = formData.ingredients
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
    
    onSubmit({
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      calories: parseFloat(formData.calories),
      description: formData.description || '',
      ingredients: ingredientsArray,
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-component">
      <h3>Tambah Menu Baru</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nama Menu *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Contoh: Nasi Goreng Spesial"
          />
        </div>
        
        <div className="form-group">
          <label>Kategori *</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="">Pilih kategori...</option>
            <option value="Makanan Berat">Makanan Berat</option>
            <option value="Makanan Ringan">Makanan Ringan</option>
            <option value="Minuman">Minuman</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Harga (Rp) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              step="1000"
              placeholder="25000"
            />
          </div>
          
          <div className="form-group">
            <label>Kalori (kcal) *</label>
            <input
              type="number"
              name="calories"
              value={formData.calories}
              onChange={handleChange}
              required
              min="0"
              placeholder="500"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Deskripsi</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Deskripsi singkat menu..."
          />
        </div>
        
        <div className="form-group">
          <label>Bahan-bahan</label>
          <textarea
            name="ingredients"
            value={formData.ingredients}
            onChange={handleChange}
            rows="2"
            placeholder="Nasi, ayam, telur, kecap (pisahkan dengan koma)"
          />
          <small>Pisahkan setiap bahan dengan koma (,)</small>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Batal
          </button>
          <button type="submit" className="btn-submit">
            Tambah Menu
          </button>
        </div>
      </form>
    </div>
  );
};

export const AutoGenerateForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    prompt: '',
    count: 3,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      count: parseInt(formData.count),
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-component">
      <h3>🤖 Generate Menu dengan AI</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Prompt / Deskripsi *</label>
          <textarea
            name="prompt"
            value={formData.prompt}
            onChange={handleChange}
            required
            rows="4"
            placeholder="Contoh: Generate 3 Indonesian traditional food menu items with high protein"
          />
          <small>Deskripsikan jenis menu yang ingin Anda generate</small>
        </div>
        
        <div className="form-group">
          <label>Jumlah Menu *</label>
          <input
            type="number"
            name="count"
            value={formData.count}
            onChange={handleChange}
            required
            min="1"
            max="10"
          />
          <small>Maksimal 10 menu</small>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Batal
          </button>
          <button type="submit" className="btn-submit">
            Generate Menu
          </button>
        </div>
      </form>
    </div>
  );
};

export const CalorieCalculationForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    food_items: '',
    total_calories: '',
    user_weight: '',
    target_time: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      food_items: formData.food_items,
      total_calories: parseFloat(formData.total_calories),
      user_weight: parseFloat(formData.user_weight),
      target_time: parseInt(formData.target_time),
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-component">
      <h3>🔥 Hitung Kalori & Olahraga</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Makanan yang Dikonsumsi *</label>
          <textarea
            name="food_items"
            value={formData.food_items}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Contoh: Nasi Goreng, Es Teh Manis, Tempe Goreng"
          />
        </div>
        
        <div className="form-group">
          <label>Total Kalori (kcal) *</label>
          <input
            type="number"
            name="total_calories"
            value={formData.total_calories}
            onChange={handleChange}
            required
            min="0"
            placeholder="750"
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Berat Badan (kg) *</label>
            <input
              type="number"
              name="user_weight"
              value={formData.user_weight}
              onChange={handleChange}
              required
              min="0"
              step="0.1"
              placeholder="70"
            />
          </div>
          
          <div className="form-group">
            <label>Target Waktu (menit) *</label>
            <input
              type="number"
              name="target_time"
              value={formData.target_time}
              onChange={handleChange}
              required
              min="0"
              placeholder="60"
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Batal
          </button>
          <button type="submit" className="btn-submit">
            Hitung Kalori
          </button>
        </div>
      </form>
    </div>
  );
};

export const RecommendationForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    preferences: '',
    max_calories: '',
    max_price: '',
    category: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      preferences: formData.preferences,
    };
    
    if (formData.max_calories) data.max_calories = parseFloat(formData.max_calories);
    if (formData.max_price) data.max_price = parseFloat(formData.max_price);
    if (formData.category) data.category = formData.category;
    
    onSubmit(data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-component">
      <h3>💡 Rekomendasi Menu</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Preferensi *</label>
          <textarea
            name="preferences"
            value={formData.preferences}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Contoh: Saya suka makanan pedas dengan protein tinggi"
          />
        </div>
        
        <div className="form-group">
          <label>Kategori</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">Semua kategori</option>
            <option value="Makanan Berat">Makanan Berat</option>
            <option value="Makanan Ringan">Makanan Ringan</option>
            <option value="Minuman">Minuman</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Max Kalori (kcal)</label>
            <input
              type="number"
              name="max_calories"
              value={formData.max_calories}
              onChange={handleChange}
              min="0"
              placeholder="500"
            />
          </div>
          
          <div className="form-group">
            <label>Max Harga (Rp)</label>
            <input
              type="number"
              name="max_price"
              value={formData.max_price}
              onChange={handleChange}
              min="0"
              step="1000"
              placeholder="50000"
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Batal
          </button>
          <button type="submit" className="btn-submit">
            Dapatkan Rekomendasi
          </button>
        </div>
      </form>
    </div>
  );
};

export const SearchForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    q: '',
    category: '',
    min_price: '',
    max_price: '',
    max_cal: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = {};
    
    if (formData.q) params.q = formData.q;
    if (formData.category) params.category = formData.category;
    if (formData.min_price) params.min_price = parseFloat(formData.min_price);
    if (formData.max_price) params.max_price = parseFloat(formData.max_price);
    if (formData.max_cal) params.max_cal = parseFloat(formData.max_cal);
    
    onSubmit(params);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-component">
      <h3>🔍 Cari Menu</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Kata Kunci</label>
          <input
            type="text"
            name="q"
            value={formData.q}
            onChange={handleChange}
            placeholder="Cari nama menu..."
          />
        </div>
        
        <div className="form-group">
          <label>Kategori</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">Semua kategori</option>
            <option value="Makanan Berat">Makanan Berat</option>
            <option value="Makanan Ringan">Makanan Ringan</option>
            <option value="Minuman">Minuman</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Min Harga (Rp)</label>
            <input
              type="number"
              name="min_price"
              value={formData.min_price}
              onChange={handleChange}
              min="0"
              step="1000"
              placeholder="10000"
            />
          </div>
          
          <div className="form-group">
            <label>Max Harga (Rp)</label>
            <input
              type="number"
              name="max_price"
              value={formData.max_price}
              onChange={handleChange}
              min="0"
              step="1000"
              placeholder="50000"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Max Kalori (kcal)</label>
          <input
            type="number"
            name="max_cal"
            value={formData.max_cal}
            onChange={handleChange}
            min="0"
            placeholder="500"
          />
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Batal
          </button>
          <button type="submit" className="btn-submit">
            Cari Menu
          </button>
        </div>
      </form>
    </div>
  );
};
