# API Data Format Reference

## 📝 Format Data untuk Setiap Endpoint

### 1. POST /menu - Create Menu

**Request Body:**
```json
{
  "name": "Nasi Goreng Spesial",
  "category": "Makanan Berat",
  "price": 25000,
  "calories": 500,
  "description": "Nasi goreng dengan bumbu spesial",
  "ingredients": ["nasi", "ayam", "telur", "kecap", "bawang merah"]
}
```

**Important:** 
- ✅ `ingredients` harus **array of strings**
- ❌ BUKAN string: `"nasi, ayam, telur"`
- ✅ Form sudah otomatis convert string → array

---

### 2. POST /menu/auto-generate - Generate Menu AI

**Request Body:**
```json
{
  "prompt": "Generate 3 Indonesian traditional food menu items with high protein",
  "count": 3
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": 123,
    "prompt": "Generate 3 Indonesian traditional food...",
    "count": 3,
    "menus": [
      {
        "name": "Rendang",
        "category": "Makanan Berat",
        "price": 35000,
        "calories": 600,
        "description": "...",
        "ingredients": ["daging sapi", "santan", "cabai"]
      }
    ],
    "generated_at": "2024-01-01T12:00:00Z"
  }
}
```

---

### 3. POST /menu/calculate-calories - Calculate Calories

**Request Body:**
```json
{
  "food_items": "Nasi Goreng, Es Teh Manis, Tempe Goreng",
  "total_calories": 750,
  "user_weight": 70,
  "target_time": 60
}
```

**Field Types:**
- `food_items`: string
- `total_calories`: number
- `user_weight`: number (kg)
- `target_time`: number (minutes)

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": 456,
    "food_items": "Nasi Goreng, Es Teh Manis, Tempe Goreng",
    "total_calories": 750,
    "user_weight": 70,
    "target_time": 60,
    "exercise_recommendations": [
      {
        "exercise": "Jogging",
        "duration": 60,
        "calories_burned": 420,
        "description": "Light jogging at moderate pace"
      }
    ],
    "calculated_at": "2024-01-01T12:00:00Z"
  }
}
```

---

### 4. POST /menu/recommendations - Get Recommendations

**Request Body:**
```json
{
  "preferences": "Saya suka makanan pedas dengan protein tinggi",
  "max_calories": 500,
  "max_price": 50000,
  "category": "Makanan Berat"
}
```

**Optional fields:**
- `max_calories`: number (optional)
- `max_price`: number (optional)
- `category`: string (optional)

**Response:**
```json
{
  "status": "success",
  "data": {
    "preferences": "Saya suka makanan pedas...",
    "recommendations": [
      {
        "menu_id": 1,
        "name": "Ayam Geprek",
        "category": "Makanan Berat",
        "price": 25000,
        "calories": 450,
        "description": "...",
        "ingredients": ["ayam", "cabai", "nasi"]
      }
    ]
  }
}
```

---

### 5. GET /menu/search - Search Menu

**Query Parameters:**
```
GET /menu/search?q=goreng&category=Makanan%20Berat&max_price=50000&max_cal=500
```

**Parameters:**
- `q`: string (search keyword)
- `category`: string (optional)
- `min_price`: number (optional)
- `max_price`: number (optional)
- `max_cal`: number (optional)
- `page`: number (default: 1)
- `per_page`: number (default: 10)

---

### 6. GET /menu - Get All Menus

**Query Parameters:**
```
GET /menu?category=Makanan%20Berat&max_price=50000&sort=price:asc&page=1&per_page=10
```

**Sort options:**
- `name:asc` / `name:desc`
- `price:asc` / `price:desc`
- `calories:asc` / `calories:desc`
- `created_at:asc` / `created_at:desc`

---

## 🔄 Data Type Conversions

### Form Input → API Format

**Ingredients (Frontend Form):**
```
Input: "nasi, ayam, telur, kecap"
              ↓
Split by comma & trim
              ↓
Output: ["nasi", "ayam", "telur", "kecap"]
```

**Price & Calories:**
```
Input: "25000" (string from form)
              ↓
parseFloat()
              ↓
Output: 25000 (number)
```

**Category:**
```
Select dropdown value → Direct string
"Makanan Berat" → "Makanan Berat"
```

---

## ❌ Common Mistakes

### 1. Wrong ingredients format
```json
// ❌ WRONG
{
  "ingredients": "nasi, ayam, telur"
}

// ✅ CORRECT
{
  "ingredients": ["nasi", "ayam", "telur"]
}
```

### 2. Wrong number format
```json
// ❌ WRONG
{
  "price": "25000",
  "calories": "500"
}

// ✅ CORRECT
{
  "price": 25000,
  "calories": 500
}
```

### 3. Missing required fields
```json
// ❌ WRONG - Missing required fields
{
  "name": "Nasi Goreng"
}

// ✅ CORRECT - All required fields
{
  "name": "Nasi Goreng",
  "category": "Makanan Berat",
  "price": 25000,
  "calories": 500,
  "ingredients": ["nasi", "ayam"]
}
```

---

## 🎯 Validation Rules

### Menu Creation:
- `name`: **required**, string, max 255 chars
- `category`: **required**, string, valid categories only
- `price`: **required**, number, >= 0
- `calories`: **required**, number, >= 0
- `description`: optional, string
- `ingredients`: **required**, array of strings

### Valid Categories:
- "Makanan Berat"
- "Makanan Ringan"
- "Minuman"
- "Dessert"

### Price & Calories:
- Must be positive numbers
- Price in IDR (Rupiah)
- Calories in kcal

---

## 🧪 Testing Examples

### Test POST Menu with curl:
```bash
curl -X POST https://penugasan-be-gdgoc.vercel.app/api/menu \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nasi Goreng Spesial",
    "category": "Makanan Berat",
    "price": 25000,
    "calories": 500,
    "description": "Nasi goreng enak",
    "ingredients": ["nasi", "ayam", "telur", "kecap"]
  }'
```

### Test Generate Menu:
```bash
curl -X POST https://penugasan-be-gdgoc.vercel.app/api/menu/auto-generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Generate 3 Indonesian food menu items",
    "count": 3
  }'
```

### Test Calculate Calories:
```bash
curl -X POST https://penugasan-be-gdgoc.vercel.app/api/menu/calculate-calories \
  -H "Content-Type: application/json" \
  -d '{
    "food_items": "Nasi Goreng, Es Teh",
    "total_calories": 750,
    "user_weight": 70,
    "target_time": 60
  }'
```

---

## 📚 Response Format

All successful responses follow this format:
```json
{
  "status": "success",
  "message": "Optional message",
  "data": { /* response data */ }
}
```

All error responses:
```json
{
  "status": "error",
  "error": "Error message description"
}
```

---

## 🔗 Related Files

- Backend Model: `GDGOC/src/models/menuModel.js`
- Backend Controller: `GDGOC/src/controllers/menuController.js`
- Frontend API Service: `fe-gdgoc/src/services/api.js`
- Frontend Form: `fe-gdgoc/src/components/FormComponents.jsx`
