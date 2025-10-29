import React, { useState } from 'react';
import { Plus, Eye, Search, ChevronRight } from 'lucide-react';
import './App.css';

const SupplierDashboard = () => {
  const [page, setPage] = useState('home');
  const [supplier, setSupplier] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [file, setFile] = useState(null);
  const [tour, setTour] = useState(0);
  const [showTour, setShowTour] = useState(true);

  const suppliers = [
    { id: 1, name: 'Acme Electronics', cat: 'Components', status: 'Pending', count: 3, time: '2.1d' },
    { id: 2, name: 'Global Metals', cat: 'Raw Materials', status: 'Resolved', count: 5, time: '1.4d' },
    { id: 3, name: 'Tech Innovations', cat: 'Software', status: 'Overdue', count: 2, time: '4.2d' },
    { id: 4, name: 'Quality Supplies', cat: 'Packaging', status: 'Resolved', count: 8, time: '1.1d' },
    { id: 5, name: 'Prime Manufacturing', cat: 'Assembly', status: 'Pending', count: 1, time: '2.8d' },
  ];

  const [queries, setQueries] = useState([
    { id: 1, sid: 1, title: 'Certificate Verification', status: 'In Progress', created: '2025-10-20', updated: '2025-10-27', due: '2025-11-03', priority: 'high' },
    { id: 2, sid: 1, title: 'Batch Quality Report', status: 'Pending', created: '2025-10-25', updated: '2025-10-25', due: '2025-11-01', priority: 'medium' },
    { id: 3, sid: 2, title: 'Compliance Audit', status: 'Resolved', created: '2025-10-10', updated: '2025-10-22', due: '2025-10-28', priority: 'high' },
  ]);

  const [form, setForm] = useState({ title: '', details: '', due: '', priority: 'medium' });

  const getStatusColor = (s) => ({ 'Resolved': '#34c759', 'Pending': '#ff9500', 'Overdue': '#ff3b30', 'In Progress': '#0071e3' }[s] || '#999');

  const filtered = suppliers.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.cat.toLowerCase().includes(search.toLowerCase()));
  const myQueries = queries.filter(q => q.sid === supplier?.id);

  const handleSubmit = () => {
    if (form.title && form.details) {
      setQueries([...queries, { id: queries.length + 1, sid: supplier.id, title: form.title, details: form.details, status: 'Pending', created: new Date().toISOString().split('T')[0], updated: new Date().toISOString().split('T')[0], due: form.due, priority: form.priority }]);
      setForm({ title: '', details: '', due: '', priority: 'medium' });
      setFile(null);
      setShowForm(false);
      setPage('home');
    }
  };

  const tours = [
    { title: 'Welcome', desc: 'Manage supplier queries all in one place' },
    { title: 'Navigation', desc: 'Switch between Overview, Suppliers, and Queries' },
    { title: 'Dashboard', desc: 'See metrics and recent activity at a glance' },
    { title: 'Suppliers', desc: 'Browse all suppliers and create new queries' },
    { title: 'Track Progress', desc: 'Monitor queries through each stage' },
    { title: 'All Set', desc: 'Start exploring the dashboard now' },
  ];

  return (
    <div className="supplier-app">
      {showTour && (
        <div className="tour-overlay">
          <div className="tour-backdrop" onClick={() => setShowTour(false)}></div>
          <div className="tour-card">
            <div className="tour-progress">
              {tours.map((_, i) => <div key={i} className={`progress-dot ${i <= tour ? 'active' : ''}`}></div>)}
              <span className="progress-number">{tour + 1}/{tours.length}</span>
            </div>
            <h3>{tours[tour].title}</h3>
            <p>{tours[tour].desc}</p>
            <div className="tour-buttons">
              {tour > 0 && <button className="tour-btn" onClick={() => setTour(tour - 1)}>Back</button>}
              <button className="tour-btn primary" onClick={() => tour === tours.length - 1 ? setShowTour(false) : setTour(tour + 1)}>
                {tour === tours.length - 1 ? 'Done' : 'Next'}
              </button>
            </div>
            <button className="skip-btn" onClick={() => setShowTour(false)}>Skip</button>
          </div>
        </div>
      )}

      <div className="app">
        <div className="header">
          <div className="header-inner">
            <div className="header-left">
              <h1>Supplier Queries</h1>
              <p>Manage and track communications</p>
            </div>
            <div className="nav">
              <button className={`nav-item ${page === 'home' ? 'active' : ''}`} onClick={() => setPage('home')}>Overview</button>
              <button className={`nav-item ${page === 'suppliers' ? 'active' : ''}`} onClick={() => setPage('suppliers')}>Suppliers</button>
              <button className={`nav-item ${page === 'status' ? 'active' : ''}`} onClick={() => setPage('status')}>Queries</button>
            </div>
          </div>
        </div>

        <div className="main">
          {page === 'home' && (
            <>
              <div className="metrics">
                {[
                  { label: 'Total', value: queries.length, icon: '📊' },
                  { label: 'Resolved', value: queries.filter(q => q.status === 'Resolved').length, icon: '✅' },
                  { label: 'In Progress', value: queries.filter(q => q.status === 'In Progress' || q.status === 'Pending').length, icon: '⏳' },
                  { label: 'Overdue', value: queries.filter(q => q.status === 'Overdue').length, icon: '⚠️' },
                ].map((m, i) => (
                  <div key={i} className="metric">
                    <div className="metric-top">
                      <div className="metric-label">{m.label}</div>
                      <div className="metric-icon">{m.icon}</div>
                    </div>
                    <div className="metric-value">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">Recent Activity</div>
                    <div className="card-subtitle">Latest queries</div>
                  </div>
                </div>
                <div className="card-body">
                  {queries.slice(-3).reverse().map(q => {
                    const s = suppliers.find(x => x.id === q.sid);
                    return (
                      <div key={q.id} className="activity-item">
                        <div className="activity-content">
                          <div className="card-title">{q.title}</div>
                          <div className="card-subtitle">{s?.name}</div>
                        </div>
                        <div className="status-badge" style={{ color: getStatusColor(q.status) }}>
                          <span className="status-dot" style={{ backgroundColor: getStatusColor(q.status) }}></span>
                          {q.status}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {page === 'suppliers' && !showForm && (
            <>
              <div className="search-box">
                <Search size={18} className="search-icon" />
                <input className="search-input" placeholder="Search suppliers…" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <div className="suppliers-list">
                {filtered.map(s => (
                  <div key={s.id} className="supplier-item">
                    <div className="supplier-info">
                      <div className="supplier-name">{s.name}</div>
                      <div className="supplier-category">{s.cat}</div>
                      <div className="supplier-details">
                        <span className="detail-item">
                          <span className="status-dot" style={{ backgroundColor: getStatusColor(s.status) }}></span>
                          {s.status}
                        </span>
                        <span className="detail-item">{s.count} queries</span>
                        <span className="detail-item">Response: {s.time}</span>
                      </div>
                    </div>
                    <div className="supplier-actions">
                      <button className="btn-icon" onClick={() => { setSupplier(s); setPage('status'); }}>
                        <Eye size={18} />
                      </button>
                      <button className="btn-icon primary" onClick={() => { setSupplier(s); setShowForm(true); }}>
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {showForm && (
            <div className="form-container">
              <button className="back-link" onClick={() => setShowForm(false)}>
                <ChevronRight size={16} style={{ transform: 'rotate(180deg)' }} />
                Back
              </button>
              <div className="form-card">
                <div className="form-title">New Query</div>
                <div className="form-subtitle">{supplier?.name}</div>

                <div className="form-group">
                  <label className="form-label">Title</label>
                  <input className="form-input" placeholder="Enter query title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <div className="priority-group">
                    {['low', 'medium', 'high'].map(p => (
                      <button key={p} className={`priority-btn ${form.priority === p ? 'active' : ''}`} onClick={() => setForm({ ...form, priority: p })}>
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Details</label>
                  <textarea className="form-textarea" placeholder="Describe your query…" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })}></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Due Date</label>
                  <input className="form-input" type="date" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label">Attachment</label>
                  <div className="file-drop" onClick={() => document.getElementById('file-upload').click()}>
                    <div className="file-drop-icon">📎</div>
                    <p>Click to upload</p>
                    <p className="small">PDF, DOC, DOCX</p>
                    <input type="file" id="file-upload" style={{ display: 'none' }} onChange={(e) => setFile(e.target.files?.[0])} />
                    {file && <div className="file-success">✓ {file.name}</div>}
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn secondary" onClick={() => setShowForm(false)}>Cancel</button>
                  <button className="btn primary" onClick={handleSubmit}>Submit</button>
                </div>
              </div>
            </div>
          )}

          {page === 'status' && !showForm && (
            <>
              {supplier && (
                <div className="status-header">
                  <button className="back-link" onClick={() => setSupplier(null)}>
                    <ChevronRight size={16} style={{ transform: 'rotate(180deg)' }} />
                  </button>
                  <div>
                    <div className="form-title">{supplier.name}</div>
                    <div className="form-subtitle">{myQueries.length} queries</div>
                  </div>
                </div>
              )}

              {!supplier && <div className="form-title" style={{ marginBottom: '24px' }}>All Queries</div>}

              {(supplier ? myQueries : queries).length === 0 ? (
                <div className="card">
                  <div className="card-body" style={{ textAlign: 'center', padding: '40px 20px' }}>
                    <p style={{ color: '#999', fontSize: '14px' }}>No queries found</p>
                  </div>
                </div>
              ) : (
                (supplier ? myQueries : queries).map(q => {
                  const s = suppliers.find(x => x.id === q.sid);
                  const stageIndex = q.status === 'Pending' ? 1 : q.status === 'In Progress' ? 2 : q.status === 'Resolved' ? 3 : 1;
                  const stages = ['Created', 'Reviewed', 'Responded', 'Resolved'];

                  return (
                    <div key={q.id} className="query-card">
                      <div className="query-status">
                        <div className="query-status-left">
                          <h4>{q.title}</h4>
                          <p>{s?.name} • {q.created}</p>
                        </div>
                        <div className="query-status-right">
                          <span className="status-badge" style={{ color: getStatusColor(q.status) }}>
                            <span className="status-dot" style={{ backgroundColor: getStatusColor(q.status) }}></span>
                            {q.status}
                          </span>
                        </div>
                      </div>

                      <div className="query-timeline">
                        <div className="timeline">
                          {stages.map((stage, idx) => (
                            <React.Fragment key={idx}>
                              <div className="timeline-step">
                                <div className={`timeline-dot ${idx < stageIndex ? 'done' : idx === stageIndex ? 'active' : 'pending'}`}>
                                  {idx < stageIndex ? '✓' : idx === stageIndex ? '●' : '○'}
                                </div>
                                <div className="timeline-label">{stage}</div>
                              </div>
                              {idx < 3 && <div className={`timeline-line ${idx < stageIndex ? 'done' : 'pending'}`}></div>}
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="query-footer">
                          <div>
                            <div className="query-info-label">Due</div>
                            <div className="query-info-value">{q.due}</div>
                          </div>
                          <div>
                            <div className="query-info-label">Updated</div>
                            <div className="query-info-value">{q.updated}</div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <button className="download-btn">
                              <span>↓</span>
                              Download
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SupplierDashboard;