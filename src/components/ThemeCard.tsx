import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ThemeState } from '../types';
import ProgressBar from './ProgressBar';

const categoryIcons: Record<string, string> = {
  Education: '🎓',
  Service: '🧑‍🏫',
  Creative: '🎨',
};

const ThemeCard: FC<{ theme: ThemeState }> = ({ theme }) => {
  const navigate = useNavigate();
  return (
    <button className="theme-card" onClick={() => navigate(`/theme/${theme.id}`)}>
      <div className="theme-card-top">
        <span className="theme-icon">{categoryIcons[theme.category] ?? '⭐'}</span>
        <span className="theme-level">LEVEL {theme.level}</span>
      </div>
      <h3>{theme.title}</h3>
      <p className="theme-tagline">{theme.tagline}</p>
      <div className="theme-meta">
        <span className="badge">{theme.category}</span>
        <span className="xp-badge">+{theme.xp} XP</span>
      </div>
      <ProgressBar value={theme.progress} />
      <div className="theme-status">{theme.status}</div>
    </button>
  );
};

export default ThemeCard;
