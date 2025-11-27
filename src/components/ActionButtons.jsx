import React from 'react';
import { 
  List, 
  Plus, 
  Search, 
  Sparkles, 
  Calculator, 
  Lightbulb,
  BarChart3,
  History
} from 'lucide-react';
import './ActionButtons.css';

const ActionButtons = ({ onAction }) => {
  const actions = [
    { id: 'list', label: 'Lihat Menu', icon: List, color: '#667eea' },
    { id: 'add', label: 'Tambah Menu', icon: Plus, color: '#48bb78' },
    { id: 'search', label: 'Cari Menu', icon: Search, color: '#ed8936' },
    { id: 'generate', label: 'Generate AI', icon: Sparkles, color: '#9f7aea' },
    { id: 'calculate', label: 'Hitung Kalori', icon: Calculator, color: '#ed64a6' },
    { id: 'recommend', label: 'Rekomendasi', icon: Lightbulb, color: '#ecc94b' },
    { id: 'stats-menu', label: 'Statistik Menu', icon: BarChart3, color: '#4299e1' },
    { id: 'history', label: 'Riwayat', icon: History, color: '#718096' },
  ];

  return (
    <div className="action-buttons">
      <p className="action-title">Pilih aksi yang ingin dilakukan:</p>
      <div className="button-grid">
        {actions.map((action) => (
          <button
            key={action.id}
            className="action-btn"
            onClick={() => onAction(action.id)}
            style={{ '--btn-color': action.color }}
          >
            <action.icon size={20} />
            <span>{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ActionButtons;
