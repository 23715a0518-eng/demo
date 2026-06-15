import { FC } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEducationStore } from '../store/useStore';

const Sidebar: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { themes, totalXp } = useEducationStore();

  const completedCount = themes.filter((theme) => theme.status === 'Completed').length;
  const isHome = location.pathname === '/';

  const menuItems = [
    { id: 'home', icon: '🏠', label: 'Home', path: '/' },
    { id: 'themes', icon: '🎓', label: 'Themes', path: '/' },
    { id: 'achievements', icon: '⭐', label: 'Achievements', path: '/' },
    { id: 'leaderboard', icon: '🏆', label: 'Leaderboard', path: '/' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="sidebar-logo-emoji">🚀</span>
          <div className="sidebar-logo-text">
            <div className="sidebar-app-name">Yuvpreneur</div>
            <div className="sidebar-app-tagline">Learn & Earn</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-nav-item ${isHome ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="sidebar-nav-icon">{item.icon}</span>
            <span className="sidebar-nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
