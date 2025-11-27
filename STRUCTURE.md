# Struktur Project Frontend

```
fe-gdgoc/
├── public/                     # Static assets
│   └── vite.svg               
│
├── src/                        # Source code
│   ├── components/            # React components
│   │   ├── ActionButtons.jsx  # Quick action buttons untuk fitur
│   │   ├── ActionButtons.css
│   │   ├── ChatBot.jsx        # Main chatbot component
│   │   ├── ChatBot.css
│   │   ├── FormComponents.jsx # Form untuk setiap API endpoint
│   │   ├── FormComponents.css
│   │   ├── ResultComponents.jsx # Display hasil dari API
│   │   └── ResultComponents.css
│   │
│   ├── services/              # API services
│   │   └── api.js            # Axios setup & API calls
│   │
│   ├── App.jsx               # Main App component
│   ├── App.css               # App styles
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
│
├── .env                       # Environment variables (local)
├── .env.example              # Example env variables
├── vercel.json               # Vercel configuration
├── netlify.toml              # Netlify configuration
├── DEPLOYMENT.md             # Deployment guide
├── README.md                 # Project documentation
└── package.json              # Dependencies

```

## 📁 Penjelasan Struktur

### `/src/components/`

#### **ChatBot.jsx & ChatBot.css**
- Komponen utama chatbot interface
- Menampilkan messages (user & bot)
- Input field untuk user mengetik
- Typing indicator saat loading
- Welcome message dengan instruksi

#### **ActionButtons.jsx & ActionButtons.css**
- Grid of action buttons
- 8 aksi utama: List, Add, Search, Generate, Calculate, Recommend, Stats, History
- Setiap button punya icon dan warna tersendiri
- Responsive grid layout

#### **FormComponents.jsx & FormComponents.css**
5 Form components untuk berbagai fitur:

1. **MenuForm** - Tambah menu baru
   - Input: name, category, price, calories, description, ingredients
   
2. **AutoGenerateForm** - Generate menu dengan AI
   - Input: prompt, count
   
3. **CalorieCalculationForm** - Hitung kalori
   - Input: food_items, total_calories, user_weight, target_time
   
4. **RecommendationForm** - Dapatkan rekomendasi
   - Input: preferences, max_calories, max_price, category
   
5. **SearchForm** - Cari menu
   - Input: q, category, min_price, max_price, max_cal

#### **ResultComponents.jsx & ResultComponents.css**
7 Display components untuk hasil API:

1. **MenuList** - Grid card untuk daftar menu
2. **GeneratedMenuResult** - Hasil generate AI
3. **CalorieResult** - Hasil perhitungan kalori + rekomendasi olahraga
4. **RecommendationResult** - Hasil rekomendasi menu
5. **StatisticsResult** - Display statistik
6. **ErrorResult** - Display error messages
7. **SuccessResult** - Display success messages

### `/src/services/`

#### **api.js**
- Axios instance dengan base URL dari env
- API functions untuk semua endpoints:
  - `menuAPI` - Menu CRUD & operations
  - `calorieAPI` - Calorie calculations
  - `generatedMenuAPI` - Generated menu operations

### Komponen Utama

#### **App.jsx**
Main application logic:
- State management untuk messages & loading
- Message handling (user input parsing)
- Action handlers
- API integration
- Message flow control

#### **main.jsx**
- React entry point
- Renders App component

## 🎨 Styling Approach

- **Modular CSS** - Each component has its own CSS file
- **CSS Variables** - For dynamic colors (`--btn-color`)
- **Responsive Design** - Mobile-first with media queries
- **Modern UI** - Gradients, shadows, animations
- **Color Scheme**: Purple gradient theme (#667eea, #764ba2)

## 🔄 Data Flow

```
User Input → ChatBot → App.jsx → API Service → Backend
                ↓
          Parse Intent
                ↓
        Show Form/Execute Action
                ↓
          API Response
                ↓
       Display Result Component
                ↓
     Show Action Buttons Again
```

## 🚀 Key Features Implementation

### 1. **Intent Recognition**
App.jsx mengparse user input untuk menentukan aksi:
- Keywords: "menu", "tambah", "cari", "generate", "kalori", dll
- Fallback ke ActionButtons jika tidak recognize

### 2. **Form Handling**
- Dynamic form display based on action
- Form submission → API call
- Cancel button untuk back

### 3. **Result Display**
- Component-based results
- Styled cards untuk data
- Error handling dengan friendly messages

### 4. **Action Flow**
- User action → Message → Form → API → Result → Action Buttons
- Seamless conversation flow

## 📦 Dependencies

```json
{
  "axios": "^1.x.x",           // HTTP client
  "lucide-react": "^0.x.x",    // Icons
  "react": "^18.x.x",          // UI library
  "react-dom": "^18.x.x",      // React DOM
  "vite": "^7.x.x"             // Build tool
}
```

## 🎯 Best Practices

1. **Component Separation** - Each component has single responsibility
2. **CSS Modules** - Scoped styling per component
3. **Error Handling** - Try-catch for all API calls
4. **Loading States** - User feedback during operations
5. **Responsive** - Mobile-friendly design
6. **Accessibility** - Semantic HTML, proper labels

## 🔧 Configuration Files

- **vercel.json** - Vercel deployment config
- **netlify.toml** - Netlify deployment config
- **vite.config.js** - Vite build configuration
- **.env** - Environment variables

## 📝 Notes

- Semua API calls menggunakan async/await
- Error messages user-friendly
- Loading indicators untuk UX yang baik
- Auto-scroll ke bottom saat ada message baru
- Form validation dengan HTML5 required attributes
