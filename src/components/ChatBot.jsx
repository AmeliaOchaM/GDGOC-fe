import React, { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import './ChatBot.css';

const ChatBot = ({ onSendMessage, messages, isLoading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <Bot className="header-icon" />
        <div>
          <h2>Menu Assistant</h2>
          <p>Tanya saya tentang menu, kalori, atau buat menu baru!</p>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <Bot size={48} className="welcome-icon" />
            <h3>Selamat datang! 👋</h3>
            <p>Saya adalah asisten menu Anda. Anda bisa:</p>
            <ul>
              <li>Melihat daftar menu</li>
              <li>Mencari menu berdasarkan kategori</li>
              <li>Generate menu otomatis dengan AI</li>
              <li>Hitung kalori makanan</li>
              <li>Dapatkan rekomendasi menu</li>
            </ul>
            <p className="hint">Ketik perintah atau pilih aksi di bawah untuk memulai!</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message ${msg.type}`}>
              <div className="message-icon">
                {msg.type === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className="message-content">
                {msg.type === 'bot' && msg.component ? (
                  msg.component
                ) : (
                  <p>{msg.text}</p>
                )}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="message bot">
            <div className="message-icon">
              <Bot size={20} />
            </div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <form className="input-container" onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ketik pesan Anda..."
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !inputValue.trim()}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatBot;
