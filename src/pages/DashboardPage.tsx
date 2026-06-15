import { useMemo } from 'react';
import { useEducationStore } from '../store/useStore';
import ThemeCard from '../components/ThemeCard';

const DashboardPage = () => {
  const { themes, totalXp } = useEducationStore();

  const completedCount = useMemo(
    () => themes.filter((theme) => theme.status === 'Completed').length,
    [themes]
  );

  return (
    <section className="dashboard-page">
      <div className="dashboard-hero">
        <div>
          <span className="theme-pill">Education</span>
          <h2>Online Entrepreneurship Themes</h2>
          <p>Pick a theme to explore the full education workflow, complete tasks, manage profit and loss, reflect, and earn XP.</p>
        </div>
        <div className="dashboard-summary">
          <div className="summary-card">
            <span>Completed</span>
            <strong>{completedCount} / {themes.length}</strong>
          </div>
          <div className="summary-card">
            <span>XP Available</span>
            <strong>{totalXp}</strong>
          </div>
        </div>
      </div>
      <div className="theme-grid">
        {themes.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} />
        ))}
      </div>
    </section>
  );
};

export default DashboardPage;
