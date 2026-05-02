import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getDashboard } from '../api';
import { useAuth } from '../context/AuthContext';

const statusColor = { todo: '--text-muted', 'in-progress': '--blue', review: '--yellow', done: '--green' };
const priorityColor = { low: '--text-muted', medium: '--blue', high: '--yellow', urgent: '--red' };

function isOverdue(task) {
  return task.dueDate && task.status !== 'done' && new Date(task.dueDate) < new Date();
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard().then(r => setStats(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p style={{ color: 'var(--text-muted)', marginTop: 2 }}>Welcome back, {user?.name} 👋</p>
          </div>
        </div>

        {loading ? <div className="spinner" /> : stats && (
          <>
            <div className="grid-3" style={{ marginBottom: 32 }}>
              {[
                { label: 'Total Tasks', value: stats.total, icon: '📋', color: 'rgba(99,102,241,0.2)' },
                { label: 'In Progress', value: stats.inProgress, icon: '⚡', color: 'rgba(59,130,246,0.2)' },
                { label: 'Completed', value: stats.done, icon: '✅', color: 'rgba(16,185,129,0.2)' },
                { label: 'To Do', value: stats.todo, icon: '📌', color: 'rgba(148,163,184,0.15)' },
                { label: 'In Review', value: stats.review, icon: '👁', color: 'rgba(245,158,11,0.2)' },
                { label: 'Overdue', value: stats.overdue, icon: '⚠️', color: 'rgba(239,68,68,0.2)' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-icon" style={{ background: s.color }}>{s.icon}</div>
                  <div>
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>My Recent Tasks</h2>
              {stats.tasks.length === 0 ? (
                <div className="empty-state">
                  <h3>No tasks assigned</h3>
                  <p>Tasks assigned to you will appear here</p>
                </div>
              ) : (
                <div>
                  {stats.tasks.slice(0, 10).map(task => (
                    <div key={task._id} style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '12px 0', borderBottom: '1px solid var(--border)',
                    }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontWeight: 500 }}>{task.title}</span>
                          {isOverdue(task) && <span style={{ fontSize: '0.7rem', color: 'var(--red)', fontWeight: 600 }}>OVERDUE</span>}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                          {task.project?.name} {task.dueDate && `· Due ${new Date(task.dueDate).toLocaleDateString()}`}
                        </div>
                      </div>
                      <span className={`badge badge-${task.status}`}>{task.status}</span>
                      <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
