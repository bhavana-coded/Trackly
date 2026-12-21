
import { useEffect, useMemo, useState } from 'react';

const API = 'http://localhost:5000/api/jobs';
const statuses = ['Applied', 'Interview', 'Selected', 'Rejected'];
const employmentTypes = ['', 'Full-time', 'Part-time', 'Internship', 'Contract'];

const emptyForm = {
  company: '',
  role: '',
  status: 'Applied',
  appliedDate: new Date().toISOString().split('T')[0],
  interviewDate: '',
  notes: '',
  location: '',
  salary: '',
  jobLink: '',
  employmentType: ''
};

function formatDate(value) {
  if (!value) return 'Not scheduled';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editForm, setEditForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('newest');
  const [view, setView] = useState('list');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [draggedId, setDraggedId] = useState(null);

  const [dark, setDark] = useState(
    () => localStorage.getItem('trackly-theme') === 'dark'
  );

  const [weeklyGoal, setWeeklyGoal] = useState(
    () => Number(localStorage.getItem('trackly-goal')) || 5
  );

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    localStorage.setItem('trackly-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('trackly-goal', String(weeklyGoal));
  }, [weeklyGoal]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await fetch(API);
      if (!res.ok) throw new Error('Could not load applications.');
      setJobs(await res.json());
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateForm = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const updateEditForm = e => {
    setEditForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addJob = async e => {
    e.preventDefault();

    if (!form.company.trim() || !form.role.trim()) {
      setError('Company and role are required.');
      return;
    }

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not add application.');

      setJobs(prev => [data, ...prev]);
      setForm(emptyForm);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = job => {
    setEditingId(job._id);
    setEditForm({
      company: job.company || '',
      role: job.role || '',
      status: job.status || 'Applied',
      appliedDate: job.appliedDate
        ? new Date(job.appliedDate).toISOString().split('T')[0] : '',
      interviewDate: job.interviewDate
        ? new Date(job.interviewDate).toISOString().split('T')[0] : '',
      notes: job.notes || '',
      location: job.location || '',
      salary: job.salary || '',
      jobLink: job.jobLink || '',
      employmentType: job.employmentType || ''
    });
    setError('');
  };

  const saveEdit = async id => {
    if (!editForm.company.trim() || !editForm.role.trim()) {
      setError('Company and role are required.');
      return;
    }

    try {
      const res = await fetch(`${API}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not save changes.');

      setJobs(prev => prev.map(job => job._id === id ? data : job));
      setEditingId(null);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not update status.');

      setJobs(prev => prev.map(job => job._id === id ? data : job));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteJob = async id => {
    if (!window.confirm('Delete this application?')) return;

    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not delete application.');

      setJobs(prev => prev.filter(job => job._id !== id));
      if (editingId === id) setEditingId(null);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const total = jobs.length;

  const counts = {
    Applied: jobs.filter(j => j.status === 'Applied').length,
    Interview: jobs.filter(j => j.status === 'Interview').length,
    Selected: jobs.filter(j => j.status === 'Selected').length,
    Rejected: jobs.filter(j => j.status === 'Rejected').length
  };

  const interviewRate = total
    ? Math.round(counts.Interview / total * 100) : 0;

  const filteredJobs = useMemo(() => jobs
    .filter(job => {
      const query = search.toLowerCase();
      const matchesSearch =
        job.company.toLowerCase().includes(query) ||
        job.role.toLowerCase().includes(query);
      return matchesSearch && (filter === 'All' || job.status === filter);
    })
    .sort((a, b) => {
      const da = new Date(a.createdAt || a.appliedDate).getTime();
      const db = new Date(b.createdAt || b.appliedDate).getTime();
      return sort === 'newest' ? db - da : da - db;
    }), [jobs, search, filter, sort]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning'
    : hour < 17 ? 'Good afternoon' : 'Good evening';

  const weekStart = new Date();
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));

  const weeklyCount = jobs.filter(job => {
    const date = new Date(job.createdAt || job.appliedDate);
    return date >= weekStart;
  }).length;

  const goalPercent = Math.min(100, Math.round(weeklyCount / weeklyGoal * 100));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const reminders = jobs
    .filter(job => {
      if (!job.interviewDate || job.status !== 'Interview') return false;
      const date = new Date(job.interviewDate);
      date.setHours(0, 0, 0, 0);
      return date.getTime() === today.getTime() ||
        date.getTime() === tomorrow.getTime();
    })
    .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate));

  const monthlyData = useMemo(() => {
    const now = new Date();

    return Array.from({ length: 6 }, (_, i) => {
      const date = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
      return {
        month: date.toLocaleDateString('en-IN', { month: 'short' }),
        count: jobs.filter(job => {
          const applied = new Date(job.appliedDate || job.createdAt);
          return applied.getMonth() === date.getMonth() &&
            applied.getFullYear() === date.getFullYear();
        }).length
      };
    });
  }, [jobs]);

  const maxMonthly = Math.max(...monthlyData.map(x => x.count), 1);

  const exportCSV = () => {
    const headers = [
      'Company', 'Role', 'Status', 'Applied Date', 'Interview Date',
      'Location', 'Salary', 'Employment Type', 'Job Link', 'Notes'
    ];

    const rows = jobs.map(job => [
      job.company, job.role, job.status,
      job.appliedDate ? formatDate(job.appliedDate) : '',
      job.interviewDate ? formatDate(job.interviewDate) : '',
      job.location, job.salary, job.employmentType, job.jobLink, job.notes
    ]);

    const escapeCSV = value =>
      `"${String(value ?? '').replace(/"/g, '""')}"`;

    const csv = [headers, ...rows]
      .map(row => row.map(escapeCSV).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'trackly-applications.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDrop = async status => {
    if (!draggedId) return;
    const job = jobs.find(item => item._id === draggedId);
    setDraggedId(null);
    if (job && job.status !== status) {
      await updateStatus(job._id, status);
    }
  };

  const renderEditForm = job => (
    <div className="edit-form">
      <h3>Edit Application</h3>
      <input name="company" value={editForm.company} onChange={updateEditForm} placeholder="Company" />
      <input name="role" value={editForm.role} onChange={updateEditForm} placeholder="Job role" />
      <select name="status" value={editForm.status} onChange={updateEditForm}>
        {statuses.map(s => <option key={s}>{s}</option>)}
      </select>
      <label className="field-label">Applied date
        <input type="date" name="appliedDate" value={editForm.appliedDate} onChange={updateEditForm} />
      </label>
      <label className="field-label">Interview date
        <input type="date" name="interviewDate" value={editForm.interviewDate} onChange={updateEditForm} />
      </label>
      <input name="location" value={editForm.location} onChange={updateEditForm} placeholder="Job location" />
      <input name="salary" value={editForm.salary} onChange={updateEditForm} placeholder="Salary / stipend" />
      <select name="employmentType" value={editForm.employmentType} onChange={updateEditForm}>
        {employmentTypes.map(t => <option key={t} value={t}>{t || 'Employment type'}</option>)}
      </select>
      <input name="jobLink" value={editForm.jobLink} onChange={updateEditForm} placeholder="Job posting URL" />
      <textarea name="notes" value={editForm.notes} onChange={updateEditForm} placeholder="Notes" rows="3" />
      <div className="actions">
        <button onClick={() => saveEdit(job._id)}>Save Changes</button>
        <button className="secondary" onClick={() => setEditingId(null)}>Cancel</button>
      </div>
    </div>
  );

  const renderJobCard = (job, draggable = false) => (
    <article
      className={`job-card ${draggable ? 'kanban-card' : ''}`}
      key={job._id}
      draggable={draggable && editingId !== job._id}
      onDragStart={() => setDraggedId(job._id)}
      onDragEnd={() => setDraggedId(null)}
    >
      {editingId === job._id ? renderEditForm(job) : (
        <>
          <div className="job-top">
            <div>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
            </div>
            {!draggable && (
              <span className={`status status-${job.status.toLowerCase()}`}>
                {job.status}
              </span>
            )}
          </div>

          <div className="job-details">
            <div><span>Applied</span><strong>{formatDate(job.appliedDate)}</strong></div>
            <div><span>Interview</span><strong>{formatDate(job.interviewDate)}</strong></div>
            {job.location && <div><span>Location</span><strong>{job.location}</strong></div>}
            {job.salary && <div><span>Salary</span><strong>{job.salary}</strong></div>}
            {job.employmentType && <div><span>Type</span><strong>{job.employmentType}</strong></div>}
          </div>

          {job.jobLink && (
            <a className="job-link" href={job.jobLink} target="_blank" rel="noreferrer">
              View job posting ↗
            </a>
          )}

          {job.notes && <div className="notes"><span>Notes</span><p>{job.notes}</p></div>}

          {job.activity?.length > 0 && (
            <details className="timeline">
              <summary>Activity timeline · {job.activity.length} events</summary>
              <div className="timeline-list">
                {[...job.activity].reverse().map((event, i) => (
                  <div className="timeline-event" key={`${event.action}-${i}`}>
                    <span className="timeline-dot" />
                    <div>
                      <strong>{event.action}</strong>
                      <small>{formatDate(event.date)}</small>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          )}

          <div className="job-actions">
            {!draggable && (
              <select value={job.status} onChange={e => updateStatus(job._id, e.target.value)}>
                {statuses.map(s => <option key={s}>{s}</option>)}
              </select>
            )}
            <button className="secondary" onClick={() => startEdit(job)}>Edit</button>
            <button className="delete" onClick={() => deleteJob(job._id)}>Delete</button>
          </div>
        </>
      )}
    </article>
  );

  return (
    <main className={`container ${dark ? 'dark-theme' : ''}`}>
      <header className="app-header">
        <div className="brand">
          <h1>Trackly<span>.</span></h1>
          <p>Your career journey, organised in one place.</p>
        </div>

        <div className="header-actions">
          <span className="header-tag">✦ My Job Dashboard</span>
          <button className="theme-toggle" onClick={() => setDark(v => !v)}>
            {dark ? '☀ Light' : '☾ Dark'}
          </button>
        </div>
      </header>

      {error && <div className="error">{error}</div>}

      <section className="welcome-panel">
        <div>
          <span className="eyebrow">YOUR CAREER SPACE</span>
          <h2>{greeting} ✨</h2>
          <p>Every application is one step closer to your next opportunity.</p>
        </div>
        <div className="goal-box">
          <div className="goal-heading">
            <strong>Weekly application goal</strong>
            <span>{weeklyCount}/{weeklyGoal}</span>
          </div>
          <div className="goal-track">
            <div className="goal-fill" style={{ width: `${goalPercent}%` }} />
          </div>
          <label className="goal-setting">
            Weekly target
            <input
              type="number"
              min="1"
              max="100"
              value={weeklyGoal}
              onChange={e => setWeeklyGoal(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
            />
          </label>
        </div>
      </section>

      <section className="stats">
        <div className="stat"><p>Total Applications</p><h2>{total}</h2></div>
        <div className="stat"><p>Interviews</p><h2>{counts.Interview}</h2></div>
        <div className="stat"><p>Selected</p><h2>{counts.Selected}</h2></div>
        <div className="stat"><p>Rejected</p><h2>{counts.Rejected}</h2></div>
      </section>

      <section className="dashboard-grid">
        <div className="analytics">
          <div className="analytics-heading">
            <div><h2>Application Overview</h2><p>Your current application status.</p></div>
            <div className="conversion"><span>{interviewRate}%</span><p>Interview share</p></div>
          </div>
          <div className="chart">
            {statuses.map(status => {
              const percentage = total ? counts[status] / total * 100 : 0;
              return (
                <div className="chart-row" key={status}>
                  <div className="chart-label"><span>{status}</span><strong>{counts[status]}</strong></div>
                  <div className="bar-track">
                    <div className={`bar bar-${status.toLowerCase()}`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="analytics monthly-panel">
          <div className="analytics-heading">
            <div><h2>Monthly Activity</h2><p>Applications in the last 6 months.</p></div>
          </div>
          <div className="monthly-chart">
            {monthlyData.map(item => (
              <div className="month-column" key={item.month}>
                <strong>{item.count}</strong>
                <div className="month-track">
                  <div className="month-bar" style={{ height: `${item.count / maxMonthly * 100}%` }} />
                </div>
                <span>{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel reminder-panel">
        <div className="section-heading">
          <div><h2>Interview Reminders</h2><p>Interviews scheduled for today and tomorrow.</p></div>
          <span className="count-pill">{reminders.length} reminders</span>
        </div>
        {reminders.length === 0 ? (
          <p className="empty">No interviews today or tomorrow. You're all caught up!</p>
        ) : reminders.map(job => {
          const date = new Date(job.interviewDate);
          date.setHours(0, 0, 0, 0);
          const label = date.getTime() === today.getTime() ? 'Today' : 'Tomorrow';
          return (
            <div className="reminder-item" key={job._id}>
              <span className="reminder-icon">◷</span>
              <div><strong>{job.company}</strong><small>{job.role}</small></div>
              <span className="reminder-date">{label} · {formatDate(job.interviewDate)}</span>
            </div>
          );
        })}
      </section>

      <section className="panel">
        <h2>Add New Application</h2>
        <form className="add-form" onSubmit={addJob}>
          <input name="company" placeholder="Company name" value={form.company} onChange={updateForm} required />
          <input name="role" placeholder="Job role" value={form.role} onChange={updateForm} required />
          <select name="status" value={form.status} onChange={updateForm}>
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
          <label className="field-label">Applied date
            <input type="date" name="appliedDate" value={form.appliedDate} onChange={updateForm} />
          </label>
          <label className="field-label">Interview date
            <input type="date" name="interviewDate" value={form.interviewDate} onChange={updateForm} />
          </label>
          <input name="location" placeholder="Job location" value={form.location} onChange={updateForm} />
          <input name="salary" placeholder="Salary / stipend" value={form.salary} onChange={updateForm} />
          <select name="employmentType" value={form.employmentType} onChange={updateForm}>
            {employmentTypes.map(t => <option key={t} value={t}>{t || 'Employment type'}</option>)}
          </select>
          <input name="jobLink" type="url" placeholder="Job posting URL (optional)" value={form.jobLink} onChange={updateForm} />
          <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={updateForm} rows="2" />
          <button type="submit">+ Add Application</button>
        </form>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div><h2>My Applications</h2><p>{filteredJobs.length} applications found</p></div>
          <div className="toolbar">
            <button className="export-button" onClick={exportCSV} disabled={!jobs.length}>↓ Export CSV</button>
            <div className="view-toggle">
              <button className={view === 'list' ? 'active-view' : 'secondary'} onClick={() => setView('list')}>List</button>
              <button className={view === 'board' ? 'active-view' : 'secondary'} onClick={() => setView('board')}>Board</button>
            </div>
          </div>
        </div>

        <div className="filters">
          <input placeholder="Search company or role..." value={search} onChange={e => setSearch(e.target.value)} />
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="All">All statuses</option>
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {loading ? <p className="empty">Loading applications...</p> :
          view === 'list' ? (
            filteredJobs.length === 0
              ? <p className="empty">No applications found. Add your first application above!</p>
              : <div className="job-list">{filteredJobs.map(job => renderJobCard(job))}</div>
          ) : (
            <div className="kanban-board">
              {statuses.map(status => {
                const columnJobs = filteredJobs.filter(job => job.status === status);
                return (
                  <div className="kanban-column" key={status}
                    onDragOver={e => e.preventDefault()}
                    onDrop={() => handleDrop(status)}>
                    <div className="kanban-heading">
                      <span className={`kanban-dot dot-${status.toLowerCase()}`} />
                      <strong>{status}</strong>
                      <span className="kanban-count">{columnJobs.length}</span>
                    </div>
                    <div className="kanban-cards">
                      {columnJobs.length
                        ? columnJobs.map(job => renderJobCard(job, true))
                        : <p className="kanban-empty">Drop an application here</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          )
        }
      </section>

      <footer>Made with care ✦ Trackly © 2026</footer>
    </main>
  );
}

export default App;
