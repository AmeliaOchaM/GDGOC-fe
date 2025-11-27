import { useState, useEffect, useRef } from 'react';
import ChatBot from './components/ChatBot';
import ActionButtons from './components/ActionButtons';
import {
  MenuForm,
  AutoGenerateForm,
  CalorieCalculationForm,
  RecommendationForm,
  SearchForm,
} from './components/FormComponents';
import {
  MenuList,
  GeneratedMenuResult,
  CalorieResult,
  RecommendationResult,
  StatisticsResult,
  ErrorResult,
  SuccessResult,
} from './components/ResultComponents';
import { menuAPI, calorieAPI, generatedMenuAPI } from './services/api';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (text, type = 'bot', component = null) => {
    setMessages((prev) => [...prev, { text, type, component }]);
  };

  const handleAction = async (actionId) => {
    let component = null;
    let formText = '';

    switch (actionId) {
      case 'list':
        addMessage('Menampilkan daftar menu...', 'user');
        await fetchAllMenus();
        return;

      case 'add':
        formText = 'Tambah menu baru';
        component = (
          <MenuForm
            onSubmit={handleCreateMenu}
            onCancel={() => addMessage('Batal menambah menu', 'bot')}
          />
        );
        break;

      case 'search':
        formText = 'Cari menu';
        component = (
          <SearchForm
            onSubmit={handleSearchMenu}
            onCancel={() => addMessage('Batal mencari menu', 'bot')}
          />
        );
        break;

      case 'generate':
        formText = 'Generate menu dengan AI';
        component = (
          <AutoGenerateForm
            onSubmit={handleGenerateMenu}
            onCancel={() => addMessage('Batal generate menu', 'bot')}
          />
        );
        break;

      case 'calculate':
        formText = 'Hitung kalori dan rekomendasi olahraga';
        component = (
          <CalorieCalculationForm
            onSubmit={handleCalculateCalories}
            onCancel={() => addMessage('Batal menghitung kalori', 'bot')}
          />
        );
        break;

      case 'recommend':
        formText = 'Dapatkan rekomendasi menu';
        component = (
          <RecommendationForm
            onSubmit={handleGetRecommendations}
            onCancel={() => addMessage('Batal mendapatkan rekomendasi', 'bot')}
          />
        );
        break;

      case 'stats-menu':
        addMessage('Lihat statistik menu', 'user');
        await fetchGeneratedMenuStats();
        return;

      case 'history':
        addMessage('Lihat riwayat', 'user');
        await fetchHistory();
        return;

      default:
        addMessage('Fitur belum tersedia', 'bot');
        return;
    }

    addMessage(formText, 'user');
    addMessage('', 'bot', component);
    
    // Show action buttons again after form
    setTimeout(() => {
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }, 100);
  };

  const handleSendMessage = async (text) => {
    addMessage(text, 'user');

    const lowerText = text.toLowerCase();

    // Parse user intent
    if (lowerText.includes('menu') && (lowerText.includes('list') || lowerText.includes('tampil') || lowerText.includes('lihat') || lowerText.includes('semua'))) {
      await fetchAllMenus();
    } else if (lowerText.includes('cari') || lowerText.includes('search')) {
      addMessage('', 'bot', (
        <SearchForm
          onSubmit={handleSearchMenu}
          onCancel={() => addMessage('Batal mencari menu', 'bot')}
        />
      ));
    } else if (lowerText.includes('tambah') || lowerText.includes('buat') || lowerText.includes('add')) {
      addMessage('', 'bot', (
        <MenuForm
          onSubmit={handleCreateMenu}
          onCancel={() => addMessage('Batal menambah menu', 'bot')}
        />
      ));
    } else if (lowerText.includes('generate') || lowerText.includes('ai')) {
      addMessage('', 'bot', (
        <AutoGenerateForm
          onSubmit={handleGenerateMenu}
          onCancel={() => addMessage('Batal generate menu', 'bot')}
        />
      ));
    } else if (lowerText.includes('kalori') || lowerText.includes('hitung') || lowerText.includes('calor')) {
      addMessage('', 'bot', (
        <CalorieCalculationForm
          onSubmit={handleCalculateCalories}
          onCancel={() => addMessage('Batal menghitung kalori', 'bot')}
        />
      ));
    } else if (lowerText.includes('rekomendasi') || lowerText.includes('saran') || lowerText.includes('recommend')) {
      addMessage('', 'bot', (
        <RecommendationForm
          onSubmit={handleGetRecommendations}
          onCancel={() => addMessage('Batal mendapatkan rekomendasi', 'bot')}
        />
      ));
    } else if (lowerText.includes('statistik') || lowerText.includes('stats')) {
      await fetchGeneratedMenuStats();
    } else if (lowerText.includes('riwayat') || lowerText.includes('history')) {
      await fetchHistory();
    } else {
      addMessage(
        'Maaf, saya tidak mengerti permintaan Anda. Silakan pilih salah satu aksi di bawah ini:',
        'bot'
      );
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  // API Handlers
  const fetchAllMenus = async () => {
    setIsLoading(true);
    try {
      const response = await menuAPI.getAllMenus();
      const menus = response.data.data || [];
      addMessage('', 'bot', <MenuList menus={menus} />);
    } catch (error) {
      addMessage('', 'bot', (
        <ErrorResult error={error.response?.data?.error || 'Gagal mengambil data menu'} />
      ));
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  const handleSearchMenu = async (params) => {
    setIsLoading(true);
    try {
      const response = await menuAPI.searchMenus(params);
      const menus = response.data.data || [];
      addMessage('', 'bot', <MenuList menus={menus} />);
    } catch (error) {
      addMessage('', 'bot', (
        <ErrorResult error={error.response?.data?.error || 'Gagal mencari menu'} />
      ));
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  const handleCreateMenu = async (data) => {
    setIsLoading(true);
    try {
      const response = await menuAPI.createMenu(data);
      addMessage('', 'bot', <SuccessResult message="Menu berhasil ditambahkan!" />);
      
      // Show the created menu
      if (response.data.data) {
        addMessage('', 'bot', <MenuList menus={[response.data.data]} />);
      }
    } catch (error) {
      console.error('Error creating menu:', error);
      const errorMsg = error.response?.data?.error 
        || error.response?.data?.message 
        || error.message 
        || 'Gagal menambahkan menu';
      addMessage('', 'bot', <ErrorResult error={errorMsg} />);
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  const handleGenerateMenu = async (data) => {
    setIsLoading(true);
    addMessage('Sedang menghasilkan menu dengan AI... Mohon tunggu.', 'bot');
    try {
      const response = await menuAPI.autoGenerateMenu(data);
      console.log('Generate Menu Response:', response);
      console.log('Response data:', response.data);
      
      const result = response.data.data;
      console.log('Result:', result);
      
      if (!result) {
        addMessage('', 'bot', <ErrorResult error="Tidak ada data hasil generate" />);
        return;
      }
      
      // Check if menus exist
      if (!result.menus || result.menus.length === 0) {
        addMessage('', 'bot', (
          <>
            <GeneratedMenuResult result={result} />
            <ErrorResult error="Menu berhasil digenerate tapi tidak ada data menu yang dikembalikan" />
          </>
        ));
        return;
      }
      
      addMessage('', 'bot', <GeneratedMenuResult result={result} />);
    } catch (error) {
      console.error('=== GENERATE MENU ERROR DETAILS ===');
      console.error('Error object:', error);
      console.error('Error message:', error.message);
      console.error('Error response:', error.response);
      console.error('Response status:', error.response?.status);
      console.error('Response data:', error.response?.data);
      console.error('Response error:', error.response?.data?.error);
      console.error('Response message:', error.response?.data?.message);
      
      // Extract detailed error message
      let errorMsg = 'Gagal generate menu';
      if (error.response?.data?.error) {
        if (typeof error.response.data.error === 'string') {
          errorMsg = error.response.data.error;
        } else if (error.response.data.error.message) {
          errorMsg = error.response.data.error.message;
          if (error.response.data.error.details) {
            console.error('Error details:', error.response.data.error.details);
          }
        }
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.message) {
        errorMsg = error.message;
      }
      
      addMessage('', 'bot', <ErrorResult error={errorMsg} />);
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  const handleCalculateCalories = async (data) => {
    setIsLoading(true);
    addMessage('Menghitung kalori dan rekomendasi olahraga...', 'bot');
    try {
      const response = await menuAPI.calculateCalories(data);
      const result = response.data.data;
      addMessage('', 'bot', <CalorieResult result={result} />);
    } catch (error) {
      addMessage('', 'bot', (
        <ErrorResult error={error.response?.data?.error || 'Gagal menghitung kalori'} />
      ));
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  const handleGetRecommendations = async (data) => {
    setIsLoading(true);
    addMessage('Mencari rekomendasi menu untuk Anda...', 'bot');
    try {
      console.log('=== GET RECOMMENDATIONS DEBUG ===');
      console.log('Request data:', JSON.stringify(data, null, 2));
      
      const response = await menuAPI.getRecommendations(data);
      
      console.log('Response:', response);
      console.log('Response data:', response.data);
      console.log('Response data type:', typeof response.data);
      console.log('Response data.data:', response.data?.data);
      console.log('Response data keys:', Object.keys(response.data || {}));
      
      const result = response.data.data || response.data;
      console.log('Result to display:', result);
      
      if (!result || Object.keys(result).length === 0) {
        addMessage('', 'bot', <ErrorResult error="Backend mengembalikan data kosong" />);
      } else {
        addMessage('', 'bot', <RecommendationResult result={result} />);
      }
    } catch (error) {
      console.error('=== GET RECOMMENDATIONS ERROR ===');
      console.error('Error:', error);
      console.error('Error response:', error.response);
      console.error('Error response data:', error.response?.data);
      console.error('Error message:', error.response?.data?.message);
      console.error('Error details:', error.response?.data?.error);
      
      const errorMsg = error.response?.data?.message || 
                       error.response?.data?.error || 
                       error.message ||
                       'Gagal mendapatkan rekomendasi';
      
      addMessage('', 'bot', <ErrorResult error={errorMsg} />);
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  const fetchGeneratedMenuStats = async () => {
    setIsLoading(true);
    try {
      const response = await generatedMenuAPI.getStatistics();
      const stats = response.data.data;
      addMessage('', 'bot', <StatisticsResult stats={stats} type="Generated Menu" />);
    } catch (error) {
      addMessage('', 'bot', (
        <ErrorResult error={error.response?.data?.error || 'Gagal mengambil statistik'} />
      ));
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      const [calorieRes, generatedRes] = await Promise.all([
        calorieAPI.getAllCalculations({ per_page: 5 }),
        generatedMenuAPI.getRecentGenerations(),
      ]);

      const calorieHistory = calorieRes.data.data || [];
      const generatedHistory = generatedRes.data.data || [];

      addMessage('📊 Riwayat Perhitungan Kalori', 'bot');
      if (calorieHistory.length > 0) {
        calorieHistory.forEach((item) => {
          addMessage('', 'bot', <CalorieResult result={item} />);
        });
      } else {
        addMessage('Belum ada riwayat perhitungan kalori', 'bot');
      }

      addMessage('✨ Riwayat Generate Menu', 'bot');
      if (generatedHistory.length > 0) {
        generatedHistory.forEach((item) => {
          addMessage('', 'bot', <GeneratedMenuResult result={item} />);
        });
      } else {
        addMessage('Belum ada riwayat generate menu', 'bot');
      }
    } catch (error) {
      addMessage('', 'bot', (
        <ErrorResult error={error.response?.data?.error || 'Gagal mengambil riwayat'} />
      ));
    } finally {
      setIsLoading(false);
      addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
    }
  };

  // Initial message with action buttons
  useEffect(() => {
    addMessage('', 'bot', <ActionButtons onAction={handleAction} />);
  }, []);

  return (
    <div className="app">
      <ChatBot
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
      <div ref={messagesEndRef} />
    </div>
  );
}

export default App;
