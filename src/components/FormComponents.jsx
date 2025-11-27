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
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Parse food items string into array of menu item names
    const foodNames = formData.food_items
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
    
    if (foodNames.length === 0) {
      alert('Mohon masukkan minimal 1 makanan');
      return;
    }
    
    // Convert to menu_items format expected by backend
    const menu_items = foodNames.map(name => ({
      name: name,
      quantity: 1
    }));
    
    onSubmit({ menu_items });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-component">
      <h3>🔥 Hitung Kalori & Olahraga</h3>
      <p className="form-hint">
        Masukkan nama makanan yang ada di database, pisahkan dengan koma.
        Sistem akan mencari kalori dari database dan memberikan rekomendasi olahraga.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Makanan yang Dikonsumsi *</label>
          <textarea
            name="food_items"
            value={formData.food_items}
            onChange={handleChange}
            required
            rows="4"
            placeholder="Contoh: Nasi Goreng Spesial, Es Teh Manis, Tempe Goreng&#10;(Pisahkan dengan koma)"
          />
          <small className="form-hint">
            💡 Tips: Gunakan nama menu yang sudah ada di database
          </small>
        </div>
        
        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn-cancel">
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
    budget: '',
    dietary_restrictions: '',
    dislikes: '',
    meal_type: '',
    cuisine: '',
    occasion: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Build preferences object
    const data = {};
    
    // Parse preferences as array
    if (formData.preferences) {
      data.preferences = formData.preferences
        .split(',')
        .map(p => p.trim())
        .filter(p => p.length > 0);
    }
    
    // Parse dietary restrictions as array
    if (formData.dietary_restrictions) {
      data.dietary_restrictions = formData.dietary_restrictions
        .split(',')
        .map(d => d.trim())
        .filter(d => d.length > 0);
    }
    
    // Parse dislikes as array
    if (formData.dislikes) {
      data.dislikes = formData.dislikes
        .split(',')
        .map(d => d.trim())
        .filter(d => d.length > 0);
    }
    
    if (formData.budget) data.budget = parseFloat(formData.budget);
    if (formData.meal_type) data.meal_type = formData.meal_type;
    if (formData.cuisine) data.cuisine = formData.cuisine;
    if (formData.occasion) data.occasion = formData.occasion;
    
    console.log('Submitting recommendation request:', data);
    onSubmit(data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-component">
      <h3>💡 Rekomendasi Menu Personalized</h3>
      <p className="form-hint">
        Sistem akan merekomendasikan menu lengkap (makanan, minuman, dessert) berdasarkan preferensi Anda
      </p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Preferensi Makanan *</label>
          <textarea
            name="preferences"
            value={formData.preferences}
            onChange={handleChange}
            required
            rows="2"
            placeholder="Contoh: pedas, protein tinggi, sayuran (pisahkan dengan koma)"
          />
          <small className="form-hint">Pisahkan dengan koma</small>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Budget (Rp)</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              min="0"
              placeholder="100000"
            />
          </div>
          
          <div className="form-group">
            <label>Jenis Makanan</label>
            <select name="meal_type" value={formData.meal_type} onChange={handleChange}>
              <option value="">Pilih...</option>
              <option value="breakfast">Sarapan</option>
              <option value="lunch">Makan Siang</option>
              <option value="dinner">Makan Malam</option>
              <option value="snack">Camilan</option>
            </select>
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Masakan</label>
            <select name="cuisine" value={formData.cuisine} onChange={handleChange}>
              <option value="">Pilih...</option>
              <option value="indonesian">Indonesia</option>
              <option value="western">Western</option>
              <option value="asian">Asia</option>
              <option value="fusion">Fusion</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Acara</label>
            <select name="occasion" value={formData.occasion} onChange={handleChange}>
              <option value="">Pilih...</option>
              <option value="casual">Santai</option>
              <option value="formal">Formal</option>
              <option value="celebration">Perayaan</option>
              <option value="romantic">Romantis</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label>Pantangan Makanan</label>
          <input
            type="text"
            name="dietary_restrictions"
            value={formData.dietary_restrictions}
            onChange={handleChange}
            placeholder="Contoh: vegetarian, halal, gluten-free (pisahkan dengan koma)"
          />
        </div>
        
        <div className="form-group">
          <label>Tidak Suka</label>
          <input
            type="text"
            name="dislikes"
            value={formData.dislikes}
            onChange={handleChange}
            placeholder="Contoh: udang, santan, pedas (pisahkan dengan koma)"
          />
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
