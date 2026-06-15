import { useMemo, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEducationStore } from '../store/useStore';
import TabNav from '../components/TabNav';
import ResourceLink from '../components/ResourceLink';
import PnLTable from '../components/PnLTable';
import StarRating from '../components/StarRating';
import type { ThemeState } from '../types';

const skillOptions = [
  'Communication',
  'Leadership',
  'Teaching',
  'Marketing',
  'Problem Solving',
  'Critical Thinking',
  'Creativity',
  'Planning',
  'Money Management',
  'Research',
] as const;

const getId = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);

const themeIcons: Record<string, string> = {
  Education: '🎓',
  Service: '🧑‍🏫',
  Creative: '🎨',
};

const ThemePage = () => {
  const { themeId } = useParams();
  const navigate = useNavigate();
  const theme = useEducationStore((state) => state.themes.find((item) => item.id === themeId));
  const updateTheme = useEducationStore((state) => state.updateTheme);
  const recalculateProgress = useEducationStore((state) => state.recalculateProgress);
  const [activeTab, setActiveTab] = useState('Overview');
  const [saveMessage, setSaveMessage] = useState('');

  if (!theme) {
    return (
      <section className="not-found">
        <h2>Theme not found</h2>
        <button type="button" onClick={() => navigate('/')}>Return to dashboard</button>
      </section>
    );
  }

  const saveAll = useEducationStore((state) => state.saveAll);

  const saveChanges = () => {
    recalculateProgress(theme.id);
    saveAll();
    setSaveMessage('Saved successfully');
    window.setTimeout(() => setSaveMessage(''), 2000);
  };

  const updateSection = (patch: Partial<ThemeState>) => {
    updateTheme(theme.id, (existing) => ({ ...existing, ...patch }));
  };

  const updateOverview = (patch: Partial<ThemeState['overview']>) => {
    updateTheme(theme.id, (existing) => ({ ...existing, overview: { ...existing.overview, ...patch } }));
  };

  const updateActivities = (items: ThemeState['activities']['items']) => {
    updateTheme(theme.id, (existing) => ({ ...existing, activities: { items } }));
  };

  const updatePnl = (patch: Partial<ThemeState['pnl']>) => {
    updateTheme(theme.id, (existing) => ({ ...existing, pnl: { ...existing.pnl, ...patch } }));
  };

  const updateReflection = (patch: Partial<ThemeState['reflection']>) => {
    updateTheme(theme.id, (existing) => ({ ...existing, reflection: { ...existing.reflection, ...patch } }));
  };

  const updateParentReview = (patch: Partial<ThemeState['parentReview']>) => {
    updateTheme(theme.id, (existing) => ({ ...existing, parentReview: { ...existing.parentReview, ...patch } }));
  };

  const totalIncome = theme.pnl.income.reduce((sum, row) => sum + row.quantity * row.unitPrice, 0);
  const totalExpenses = theme.pnl.expenses.reduce((sum, row) => sum + row.quantity * row.unitPrice, 0);
  const netProfit = totalIncome - totalExpenses;
  const profitMargin = totalIncome > 0 ? Math.round((netProfit / totalIncome) * 100) : 0;

  const sectionComplete = useMemo(
    () => ({
      overview: theme.overview.checked,
      activities: theme.activities.items.every((item) => item.completed && item.response.trim().length > 0),
      pnl: theme.pnl.income.length > 0 && theme.pnl.expenses.length > 0,
      reflection:
        theme.reflection.proud.trim().length > 0 &&
        theme.reflection.challenging.trim().length > 0 &&
        theme.reflection.lesson.trim().length > 0,
      parentReview: theme.parentReview.approved && theme.parentReview.signature.trim().length > 0,
    }),
    [theme]
  );

  // Enhanced exact completion checks as per specification
  useEffect(() => {
    // compute stricter activities complete: every activity must be completed and have a response
    const activitiesComplete = theme.activities.items.length > 0 && theme.activities.items.every((item) => {
      const hasResponse = item.response.trim().length > 0;
      return item.completed && hasResponse;
    });

    // compute stricter pnl complete: at least one meaningful income row and one meaningful expense row
    const incomeHasMeaning = theme.pnl.income.some((r) => (r.quantity * r.unitPrice) > 0 || r.description.trim().length > 0);
    const expensesHasMeaning = theme.pnl.expenses.some((r) => (r.quantity * r.unitPrice) > 0 || r.description.trim().length > 0);
    const pnlComplete = incomeHasMeaning && expensesHasMeaning;

    // reflection complete: all questions answered and at least one skill selected
    const reflectionComplete =
      theme.reflection.proud.trim().length > 0 &&
      theme.reflection.challenging.trim().length > 0 &&
      theme.reflection.differently.trim().length > 0 &&
      theme.reflection.lesson.trim().length > 0 &&
      theme.reflection.skills.length > 0;

    // parent review complete: score, rating, money, signature, feedback, approved
    const parent = theme.parentReview;
    const parentComplete =
      typeof parent.score === 'number' && parent.score >= 0 &&
      typeof parent.rating === 'number' && parent.rating > 0 &&
      (parent.money > 0 || (parent.customMoney && Number(parent.customMoney) > 0)) &&
      parent.signature.trim().length > 0 &&
      parent.feedback.trim().length > 0 &&
      parent.approved === true;

    const updates: Partial<ThemeState> = {};
    if (theme.overviewCompleted !== theme.overview.checked) updates.overviewCompleted = theme.overview.checked;
    if (theme.activitiesCompleted !== activitiesComplete) updates.activitiesCompleted = activitiesComplete;
    if (theme.pnlCompleted !== pnlComplete) updates.pnlCompleted = pnlComplete;
    if (theme.reflectionCompleted !== reflectionComplete) updates.reflectionCompleted = reflectionComplete;
    if (theme.parentReviewCompleted !== parentComplete) updates.parentReviewCompleted = parentComplete;

    const hasUpdates = Object.keys(updates).length > 0;
    if (hasUpdates) {
      updateTheme(theme.id, (existing) => ({ ...existing, ...updates }));
      // recalculate progress after updating completion flags
      recalculateProgress(theme.id);
    }
  }, [theme, updateTheme, recalculateProgress]);

  const markSection = (section: 'overview' | 'activities' | 'pnl' | 'reflection' | 'parentReview') => {
    let valid = false;
    switch (section) {
      case 'overview':
        valid = sectionComplete.overview;
        updateSection({ overviewCompleted: valid });
        break;
      case 'activities':
        valid = sectionComplete.activities;
        updateSection({ activitiesCompleted: valid });
        break;
      case 'pnl':
        valid = sectionComplete.pnl;
        updateSection({ pnlCompleted: valid });
        break;
      case 'reflection':
        valid = sectionComplete.reflection;
        updateSection({ reflectionCompleted: valid });
        break;
      case 'parentReview':
        valid = sectionComplete.parentReview;
        updateSection({ parentReviewCompleted: valid });
        break;
      default:
        break;
    }
    recalculateProgress(theme.id);

    // navigate to next logical tab after marking complete
    const tabOrder = ['Overview', 'Activities', 'P&L Statement', 'Reflection', 'Parent Review'];
    const sectionToTab: Record<string, string> = {
      overview: 'Overview',
      activities: 'Activities',
      pnl: 'P&L Statement',
      reflection: 'Reflection',
      parentReview: 'Parent Review',
    };

    if (section === 'parentReview') {
      // when parent review is finalized, go back to dashboard
      navigate('/');
      return;
    }

    const currentTab = sectionToTab[section];
    const idx = tabOrder.indexOf(currentTab);
    if (idx !== -1 && idx < tabOrder.length - 1) {
      setActiveTab(tabOrder[idx + 1]);
    }
  };

  // Evidence upload removed to simplify activities for kids (responses only)

  const handleAddRow = (section: 'income' | 'expenses') => {
    const row = { id: getId(), description: '', quantity: 0, unitPrice: 0 };
    if (section === 'income') updatePnl({ income: [...theme.pnl.income, row] });
    if (section === 'expenses') updatePnl({ expenses: [...theme.pnl.expenses, row] });
  };

  const handleRemoveRow = (section: 'income' | 'expenses', id: string) => {
    if (section === 'income') updatePnl({ income: theme.pnl.income.filter((row) => row.id !== id) });
    if (section === 'expenses') updatePnl({ expenses: theme.pnl.expenses.filter((row) => row.id !== id) });
  };

  const handleRowChange = (
    section: 'income' | 'expenses',
    id: string,
    field: 'description' | 'quantity' | 'unitPrice',
    value: string | number
  ) => {
    const rows = theme.pnl[section].map((row) =>
      row.id === id ? { ...row, [field]: value } : row
    );
    if (section === 'income') updatePnl({ income: rows });
    else updatePnl({ expenses: rows });
  };

  return (
    <section className="theme-page">
      <div className="theme-header">
        <div className="theme-badge">{themeIcons[theme.category] ?? '⭐'}</div>
        <div className="theme-heading">
          <p className="micro-label">Level {theme.level} · {theme.category}</p>
          <h2>{theme.title}</h2>
          <p className="theme-description">{theme.description}</p>
          <div className="theme-details">
            <span className={`status-pill ${theme.status.toLowerCase().replace(' ', '-')}`}>{theme.status}</span>
            <span className="xp-pill">+{theme.xp} XP</span>
          </div>
        </div>
        <div className="header-summary">
          <div>Progress</div>
          <div className="progress-summary">{theme.progress}%</div>
        </div>
      </div>

      <TabNav active={activeTab} onSelect={setActiveTab} />
      <div className="tab-content">
        {activeTab === 'Overview' && (
          <div className="overview-panel">
            <div className="overview-grid">
              <article className="card">
                <h3>Theme introduction</h3>
                <p>{theme.introduction}</p>
              </article>
              <article className="card">
                <h3>What you'll learn</h3>
                <ul>
                  {theme.outcomes.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
              <article className="card">
                <h3>Success criteria</h3>
                <ul>
                  {theme.objectives.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
              <article className="card">
                <h3>Instructions</h3>
                <ol>
                  {theme.instructions.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </article>
            </div>
            <div className="resources-card card">
              <h3>Resources</h3>
              <div className="resource-list">
                {theme.resources.map((resource) => (
                  <ResourceLink key={resource.label} label={resource.label} url={resource.url} />
                ))}
              </div>
            </div>
            <div className="overview-action card">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={theme.overview.checked}
                  onChange={(event) => updateOverview({ checked: event.target.checked })}
                />
                I have read the introduction and completed the overview section.
              </label>
              <textarea
                value={theme.overview.notes}
                onChange={(event) => updateOverview({ notes: event.target.value })}
                placeholder="Write your notes or observations from this theme introduction..."
              />
              <div className="action-row">
                <button type="button" className="save-button" onClick={saveChanges}>Save Overview</button>
                <button type="button" className="complete-button" onClick={() => markSection('overview')}>
                  Mark Overview Complete
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Activities' && (
          <div className="activities-panel">
            <div className="activity-grid">
              {theme.activities.items.map((item) => (
                <div key={item.id} className="activity-card card">
                  <div className="activity-header">
                    <h4>{item.label}</h4>
                    <label className="checkbox-label small">
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={(event) =>
                          updateActivities(
                            theme.activities.items.map((next) =>
                              next.id === item.id ? { ...next, completed: event.target.checked } : next
                            )
                          )
                        }
                      />
                      Completed
                    </label>
                  </div>
                  <textarea
                    value={item.response}
                    onChange={(event) =>
                      updateActivities(
                        theme.activities.items.map((next) =>
                          next.id === item.id ? { ...next, response: event.target.value } : next
                        )
                      )
                    }
                    placeholder="Type your answer or lesson plan here..."
                  />
                </div>
              ))}
            </div>
            <div className="action-row">
              <button type="button" className="save-button" onClick={saveChanges}>Save Activities</button>
              <button type="button" className="complete-button" onClick={() => markSection('activities')}>
                Mark Activities Complete
              </button>
            </div>
          </div>
        )}

        {activeTab === 'P&L Statement' && (
          <div className="pnl-panel">
            <div className="pnl-summary-cards">
              <div className="stat-card">
                <span>Total Income</span>
                <strong>₹{totalIncome.toFixed(2)}</strong>
              </div>
              <div className="stat-card red">
                <span>Total Expenses</span>
                <strong>₹{totalExpenses.toFixed(2)}</strong>
              </div>
              <div className="stat-card">
                <span>Net Profit / Loss</span>
                <strong className={netProfit < 0 ? 'negative' : 'positive'}>₹{netProfit.toFixed(2)}</strong>
              </div>
              <div className="stat-card">
                <span>Profit Margin</span>
                <strong>{profitMargin}%</strong>
              </div>
            </div>
            <PnLTable
              title="Income / Revenue"
              rows={theme.pnl.income}
              onChangeRow={(id, field, value) => handleRowChange('income', id, field, value)}
              onRemoveRow={(id) => handleRemoveRow('income', id)}
              onAddRow={() => handleAddRow('income')}
            />
            <PnLTable
              title="Expenses / Costs"
              rows={theme.pnl.expenses}
              onChangeRow={(id, field, value) => handleRowChange('expenses', id, field, value)}
              onRemoveRow={(id) => handleRemoveRow('expenses', id)}
              onAddRow={() => handleAddRow('expenses')}
            />
            <div className="notes-card card">
              <h3>My calculations & notes</h3>
              <textarea
                value={theme.pnl.notes}
                onChange={(event) => updatePnl({ notes: event.target.value })}
                placeholder="Write observations, calculations, or anything you learned from the P&L sheet."
              />
            </div>
            <div className="action-row">
              <button type="button" className="save-button" onClick={saveChanges}>Save P&L</button>
              <button type="button" className="complete-button" onClick={() => markSection('pnl')}>
                Mark P&L Complete
              </button>
            </div>
          </div>
        )}

        {activeTab === 'Reflection' && (
          <div className="reflection-panel">
            <div className="reflection-grid">
              <label className="reflection-card card">
                <span>What I am most proud of</span>
                <textarea
                  value={theme.reflection.proud}
                  onChange={(event) => updateReflection({ proud: event.target.value })}
                  placeholder="Describe your biggest win from this theme..."
                />
              </label>
              <label className="reflection-card card">
                <span>What was most challenging</span>
                <textarea
                  value={theme.reflection.challenging}
                  onChange={(event) => updateReflection({ challenging: event.target.value })}
                  placeholder="What was the hardest part? Why?"
                />
              </label>
              <label className="reflection-card card">
                <span>What I'd do differently</span>
                <textarea
                  value={theme.reflection.differently}
                  onChange={(event) => updateReflection({ differently: event.target.value })}
                  placeholder="If you could start over, what would you change?"
                />
              </label>
              <label className="reflection-card card">
                <span>Key lesson I learned</span>
                <textarea
                  value={theme.reflection.lesson}
                  onChange={(event) => updateReflection({ lesson: event.target.value })}
                  placeholder="What is the most important thing this theme taught you?"
                />
              </label>
            </div>
            <div className="skills-card card">
              <h3>Skills developed</h3>
              <div className="skills-grid">
                {skillOptions.map((skill) => (
                  <label key={skill} className="skill-checkbox">
                    <input
                      type="checkbox"
                      checked={theme.reflection.skills.includes(skill)}
                      onChange={(event) => {
                        const nextSkills = event.target.checked
                          ? [...theme.reflection.skills, skill]
                          : theme.reflection.skills.filter((next) => next !== skill);
                        updateReflection({ skills: nextSkills });
                      }}
                    />
                    <span className="skill-label">{skill}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="action-row">
              <button type="button" className="save-button" onClick={saveChanges}>Save Reflection</button>
              <button type="button" className="continue-button" onClick={() => setActiveTab('Parent Review')}>
                Continue to Parent Review
              </button>
            </div>
          </div>
        )}

        {activeTab === 'Parent Review' && (
          <div className="parent-panel">
            <div className="review-grid">
              <div className="review-card card">
                <h3>Completion score</h3>
                <div className="slider-group">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={theme.parentReview.score}
                    onChange={(event) => updateParentReview({ score: Number(event.target.value) })}
                  />
                  <strong>{theme.parentReview.score} / 100</strong>
                </div>
              </div>
              <div className="review-card card">
                <h3>Work quality</h3>
                <StarRating value={theme.parentReview.rating} onChange={(value) => updateParentReview({ rating: value })} />
                <p className="rating-label">{['Needs work', 'Fair', 'Good work', 'Great', 'Excellent'][theme.parentReview.rating - 1] || 'Rate the work'}</p>
              </div>
              <div className="review-card card">
                <h3>Pocket money earned</h3>
                <div className="money-grid">
                  {[50, 100, 200, 500, 1000].map((amount) => (
                    <button
                      type="button"
                      key={amount}
                      className={theme.parentReview.money === amount ? 'money-button active' : 'money-button'}
                      onClick={() => updateParentReview({ money: amount, customMoney: '' })}
                    >
                      ₹{amount}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="0"
                  value={theme.parentReview.customMoney}
                  onChange={(event) => updateParentReview({ customMoney: event.target.value, money: Number(event.target.value) || theme.parentReview.money })}
                  placeholder="Custom amount"
                />
              </div>
              <div className="review-card card">
                <h3>Date reviewed</h3>
                <input
                  type="date"
                  value={theme.parentReview.date}
                  onChange={(event) => updateParentReview({ date: event.target.value })}
                />
                <label className="signature-label">
                  Parent signature
                  <input
                    type="text"
                    value={theme.parentReview.signature}
                    onChange={(event) => updateParentReview({ signature: event.target.value })}
                    placeholder="Type parent's full name"
                  />
                </label>
              </div>
            </div>
            <div className="feedback-card card">
              <h3>Parent's feedback & message</h3>
              <textarea
                value={theme.parentReview.feedback}
                onChange={(event) => updateParentReview({ feedback: event.target.value })}
                placeholder="Write your feedback, encouragement, and suggestions for your young entrepreneur..."
              />
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={theme.parentReview.approved}
                  onChange={(event) => updateParentReview({ approved: event.target.checked })}
                />
                I approve this student project and confirm it is complete.
              </label>
            </div>
            <div className="action-row">
              <button type="button" className="save-button" onClick={saveChanges}>Save Parent Review</button>
              <button type="button" className="complete-button" onClick={() => markSection('parentReview')}>
                Finalize Parent Review
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="save-status">
        {saveMessage && <span>{saveMessage}</span>}
      </div>
    </section>
  );
};

export default ThemePage;
