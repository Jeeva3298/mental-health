import React, { useState, useEffect } from 'react';

const SessionManagement = () => {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [filter, setFilter] = useState('upcoming');

  useEffect(() => {
    // Mock data
    setSessions([
      { 
        id: 1, 
        student: 'Alice Williams', 
        counselor: 'Dr. Sarah Johnson', 
        date: '2024-02-25', 
        time: '10:00 AM',
        status: 'scheduled',
        type: 'individual',
        notes: 'First time consultation'
      },
      { 
        id: 2, 
        student: 'Bob Miller', 
        counselor: 'Dr. Michael Chen', 
        date: '2024-02-25', 
        time: '11:30 AM',
        status: 'scheduled',
        type: 'individual',
        notes: 'Follow-up session'
      },
      { 
        id: 3, 
        student: 'Carol White', 
        counselor: 'Dr. Emily Rodriguez', 
        date: '2024-02-24', 
        time: '2:00 PM',
        status: 'completed',
        type: 'group',
        notes: 'Group therapy session'
      },
      { 
        id: 4, 
        student: 'David Brown', 
        counselor: 'Dr. David Kim', 
        date: '2024-02-26', 
        time: '3:30 PM',
        status: 'pending',
        type: 'individual',
        notes: 'Requested by student'
      },
    ]);
  }, []);

  const filteredSessions = sessions.filter(session => {
    if (filter === 'upcoming') return session.status === 'scheduled';
    if (filter === 'completed') return session.status === 'completed';
    if (filter === 'pending') return session.status === 'pending';
    return true;
  });

  const handleStatusChange = (sessionId, newStatus) => {
    setSessions(sessions.map(s => 
      s.id === sessionId ? { ...s, status: newStatus } : s
    ));
  };

  const handleJoinSession = (session) => {
    // Open video call interface
    window.open('#', '_blank');
  };

  return (
    <div className="session-management">
      <h1>Session Management</h1>

      <div className="session-filters">
        <button 
          className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
          onClick={() => setFilter('upcoming')}
        >
          Upcoming
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Sessions
        </button>
      </div>

      <div className="sessions-grid">
        {filteredSessions.map(session => (
          <div key={session.id} className={`session-card ${session.status}`}>
            <div className="session-header">
              <h3>{session.student}</h3>
              <span className={`status-badge ${session.status}`}>
                {session.status}
              </span>
            </div>
            
            <div className="session-details">
              <p><strong>Counselor:</strong> {session.counselor}</p>
              <p><strong>Date:</strong> {session.date}</p>
              <p><strong>Time:</strong> {session.time}</p>
              <p><strong>Type:</strong> {session.type}</p>
              <p><strong>Notes:</strong> {session.notes}</p>
            </div>

            <div className="session-actions">
              {session.status === 'scheduled' && (
                <>
                  <button 
                    className="btn-primary"
                    onClick={() => handleJoinSession(session)}
                  >
                    Join Session
                  </button>
                  <button 
                    className="btn-secondary"
                    onClick={() => handleStatusChange(session.id, 'completed')}
                  >
                    Mark Completed
                  </button>
                </>
              )}
              
              {session.status === 'pending' && (
                <>
                  <button 
                    className="btn-primary"
                    onClick={() => handleStatusChange(session.id, 'scheduled')}
                  >
                    Approve
                  </button>
                  <button 
                    className="btn-danger"
                    onClick={() => handleStatusChange(session.id, 'cancelled')}
                  >
                    Reject
                  </button>
                </>
              )}

              {session.status === 'completed' && (
                <button className="btn-secondary">
                  View Notes
                </button>
              )}

              <button 
                className="btn-icon"
                onClick={() => setSelectedSession(session)}
              >
                📋
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedSession && (
        <div className="modal-overlay" onClick={() => setSelectedSession(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Session Details</h2>
            <div className="session-full-details">
              <p><strong>Student:</strong> {selectedSession.student}</p>
              <p><strong>Counselor:</strong> {selectedSession.counselor}</p>
              <p><strong>Date & Time:</strong> {selectedSession.date} at {selectedSession.time}</p>
              <p><strong>Status:</strong> {selectedSession.status}</p>
              <p><strong>Session Type:</strong> {selectedSession.type}</p>
              <p><strong>Notes:</strong> {selectedSession.notes}</p>
            </div>
            <button 
              className="btn-primary"
              onClick={() => setSelectedSession(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionManagement;