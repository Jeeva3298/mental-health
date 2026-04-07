import React, { useState, useEffect } from 'react';

const TherapyScheduling = ({ user }) => {
  const [counselors, setCounselors] = useState([]);
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  [selectedTime, setSelectedTime] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [step, setStep] = useState(1);
  const [sessionType, setSessionType] = useState('individual');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    // Mock counselors data
    setCounselors([
      { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Anxiety & Depression', experience: '10 years', rating: 4.9, availability: ['Mon', 'Wed', 'Fri'] },
      { id: 2, name: 'Dr. Michael Chen', specialty: 'Academic Stress', experience: '8 years', rating: 4.8, availability: ['Tue', 'Thu', 'Sat'] },
      { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Relationship Issues', experience: '12 years', rating: 5.0, availability: ['Mon', 'Tue', 'Thu'] },
      { id: 4, name: 'Dr. David Kim', specialty: 'Mindfulness & Meditation', experience: '6 years', rating: 4.7, availability: ['Wed', 'Fri', 'Sat'] },
    ]);
  }, []);

  useEffect(() => {
    if (selectedCounselor && selectedDate) {
      // Generate mock available time slots
      const mockSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];
      setAvailableSlots(mockSlots);
    }
  }, [selectedCounselor, selectedDate]);

  const handleCounselorSelect = (counselor) => {
    setSelectedCounselor(counselor);
    setStep(2);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    // Submit booking
    const booking = {
      counselorId: selectedCounselor.id,
      counselorName: selectedCounselor.name,
      date: selectedDate,
      time: selectedTime,
      type: sessionType,
      notes: notes,
      studentId: user.id,
      studentName: user.name
    };
    
    console.log('Booking submitted:', booking);
    // API call to save booking
    alert('Session booked successfully!');
    setStep(1);
    setSelectedCounselor(null);
    setSelectedDate('');
    setSelectedTime('');
    setNotes('');
  };

  return (
    <div className="scheduling-container">
      <h1>Schedule a Therapy Session</h1>
      
      <div className="progress-bar">
        <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
          <span className="step-number">1</span>
          <span className="step-label">Choose Counselor</span>
        </div>
        <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
          <span className="step-number">2</span>
          <span className="step-label">Select Time</span>
        </div>
        <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
          <span className="step-number">3</span>
          <span className="step-label">Session Details</span>
        </div>
        <div className={`progress-step ${step >= 4 ? 'active' : ''}`}>
          <span className="step-number">4</span>
          <span className="step-label">Confirm</span>
        </div>
      </div>

      {step === 1 && (
        <div className="counselor-selection">
          <h2>Select a Counselor</h2>
          <div className="counselors-grid">
            {counselors.map(counselor => (
              <div key={counselor.id} className="counselor-card">
                <div className="counselor-avatar">👤</div>
                <h3>{counselor.name}</h3>
                <p className="specialty">{counselor.specialty}</p>
                <p className="experience">{counselor.experience} experience</p>
                <div className="rating">⭐ {counselor.rating}</div>
                <p className="availability">Available: {counselor.availability.join(', ')}</p>
                <button 
                  className="btn-primary"
                  onClick={() => handleCounselorSelect(counselor)}
                >
                  Select
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 2 && selectedCounselor && (
        <div className="time-selection">
          <h2>Select Date & Time</h2>
          <button className="btn-back" onClick={handleBack}>← Back</button>
          
          <div className="date-picker">
            <label>Select Date:</label>
            <input
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={selectedDate}
              onChange={(e) => handleDateSelect(e.target.value)}
            />
          </div>

          {selectedDate && (
            <div className="time-slots">
              <h3>Available Time Slots</h3>
              <div className="slots-grid">
                {availableSlots.map(time => (
                  <button
                    key={time}
                    className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                    onClick={() => handleTimeSelect(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedDate && selectedTime && (
            <button className="btn-primary" onClick={handleNext}>
              Continue to Details
            </button>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="session-details">
          <h2>Session Details</h2>
          <button className="btn-back" onClick={handleBack}>← Back</button>
          
          <div className="details-form">
            <div className="form-group">
              <label>Session Type:</label>
              <select value={sessionType} onChange={(e) => setSessionType(e.target.value)}>
                <option value="individual">Individual Session</option>
                <option value="group">Group Session</option>
                <option value="couples">Couples Counseling</option>
              </select>
            </div>

            <div className="form-group">
              <label>Any specific concerns or topics you'd like to discuss?</label>
              <textarea
                rows="4"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional: Share any specific issues or goals for this session..."
              />
            </div>

            <button className="btn-primary" onClick={handleNext}>
              Review Booking
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="confirmation">
          <h2>Confirm Your Booking</h2>
          <button className="btn-back" onClick={handleBack}>← Back</button>
          
          <div className="booking-summary">
            <div className="summary-item">
              <span className="summary-label">Counselor:</span>
              <span className="summary-value">{selectedCounselor.name}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Date:</span>
              <span className="summary-value">{selectedDate}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Time:</span>
              <span className="summary-value">{selectedTime}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Session Type:</span>
              <span className="summary-value">{sessionType}</span>
            </div>
            {notes && (
              <div className="summary-item">
                <span className="summary-label">Notes:</span>
                <span className="summary-value">{notes}</span>
              </div>
            )}
          </div>

          <div className="confirmation-actions">
            <button className="btn-primary" onClick={handleSubmit}>
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TherapyScheduling;