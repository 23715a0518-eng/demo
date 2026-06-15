import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import ThemePage from './pages/ThemePage';
import Sidebar from './components/Sidebar';
import { useEducationStore } from './store/useStore';

function App() {
  const { totalXp } = useEducationStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const title = location.pathname.includes('/theme/') ? 'Theme Workspace' : 'Education Dashboard';

  const headerLabel = useMemo(() => {
    if (location.pathname.includes('/theme/')) {
      return 'Complete your theme workflow to earn XP and mark learning complete.';
    }
    return 'Explore education themes, track progress, and continue any lesson workspace instantly.';
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <header className="site-header">
          <div className="brand">
            <span className="brand-icon">Yuvpreneur™</span>
            <span className="brand-subtitle">Entrepreneurship Education</span>
          </div>
          <div className="header-actions">
            <div className="xp-summary">Total XP: <strong>{totalXp}</strong></div>
            <button type="button" className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </header>
        <div className="page-intro">
          <div>
            <h1>{title}</h1>
            <p>{headerLabel}</p>
          </div>
        </div>
        <main className="page-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/theme/:themeId" element={<ThemePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
