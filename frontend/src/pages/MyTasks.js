import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getMyTasks, updateTask } from '../api';

export default function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    getMyTasks().then(r => setTasks(r.data)).finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const res = await updateTask(taskId, { status: newStatus });
      setTasks(prev => prev.map(t => t._id === taskId ? res.data : t));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const filtered = filter === 'all' ? tasks :
    filter === 'overdue' ? tasks.filter(t => t.dueDate && t.status !== 'done' && new Date(t.dueDate) < new Date()) :
    tasks.filter(t => t.status === filter);

  return (
    <div className="page-container">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">My Tasks</h1>
          <span style={{ color: 'var(--text-muted)' }}>{tasks.length} total</span>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {['all','todo','in-progress','review','done','overdue'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '6px 14px', borderRadius: 20, cursor: 'pointer',
              fontFamily: 'inherit', fontSize: '0.85rem', fontWeight: 600,
              border: '1px solid ' + (filter === f ? 'var(--accent)' : 'var(--border)'),
              background: filter === f ? 'var(--accent-dim)' : 'transparent',
              color: filter === f ? 'var(--accent-light)' : 'var(--text-muted)',
            }}>{f}</button>
          ))}
        </div>

        {loading ? <div className="spinner" /> : filtered.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks found</h3>
            <p>Tasks assigned to you will appear here</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.map(task => {
              const isOverdue = task.dueDate && task.status !== 'done' && new Date(task.dueDate) < new Date();
              return (
                <div key={task._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontWeight: 600 }}>{task.title}</span>
                      {isOverdue && <span style={{ fontSize: '0.7rem', color: 'var(--red)', fontWeight: 700, background: 'rgba(239,68,68,0.15)', padding: '2px 6px', borderRadius: 4 }}>OVERDUE</span>}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Project: {task.project?.name}
                      {task.dueDate && ` · Due ${new Date(task.dueDate).toLocaleDateString()}`}
                    </div>
                  </div>
                  <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                  <select
                    className="input"
                    style={{ width: 'auto', padding: '6px 10px', fontSize: '0.85rem' }}
                    value={task.status}
                    onChange={e => handleStatusChange(task._id, e.target.value)}
                  >
                    {['todo','in-progress','review','done'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
