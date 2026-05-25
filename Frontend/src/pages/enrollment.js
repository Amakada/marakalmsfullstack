import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEnrollmentGuard } from './enrollmentGuard';

const paymentMethods = [
  { value: 'mpesa', label: 'M-Pesa' },
  { value: 'kcb', label: 'KCB Bank' },
  { value: 'equity', label: 'Equity Bank' },
];

const Enrollment = () => {
  const { canEnroll, loading } = useEnrollmentGuard();
  const location = useLocation();
  const navigate = useNavigate();
  // Course can be passed via location.state or fallback to query param
  const course = location.state?.course || null;

  const [selectedPayment, setSelectedPayment] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  if (loading) return <div>Loading...</div>;
  if (!canEnroll) return <div style={{color:'red'}}>You must be logged in to enroll in a course.</div>;
  if (!course) return <div style={{color:'red'}}>No course selected for enrollment.</div>;

  const handleEnroll = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!selectedPayment) {
      setError('Please select a payment method.');
      return;
    }
    setEnrolling(true);
    // Simulate payment/enrollment process
    setTimeout(() => {
      setEnrolling(false);
      setSuccess(`Enrollment successful! Payment received via ${paymentMethods.find(m => m.value === selectedPayment).label}.`);
      setTimeout(() => navigate('/courses'), 2000);
    }, 1500);
  };

  return (
    <div style={{ maxWidth: 420, margin: '2rem auto', padding: '2rem', background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
      <h2>Enroll in Course</h2>
      <div style={{ marginBottom: 16 }}>
        <strong>Course:</strong> {course.title}<br/>
        <strong>Price:</strong> {course.price}
      </div>
      <form onSubmit={handleEnroll}>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="payment-method"><strong>Payment Method:</strong></label><br/>
          <select
            id="payment-method"
            value={selectedPayment}
            onChange={e => setSelectedPayment(e.target.value)}
            style={{ padding: '0.5rem 1rem', borderRadius: 6, border: '1px solid #ccc', minWidth: 180 }}
            required
          >
            <option value="">Select payment method</option>
            {paymentMethods.map(method => (
              <option key={method.value} value={method.value}>{method.label}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="course-button"
          style={{ width: '100%', padding: '0.7rem', fontWeight: 600, fontSize: '1.1rem' }}
          disabled={enrolling}
        >
          {enrolling ? 'Processing...' : 'Confirm Enrollment & Pay'}
        </button>
        {error && <div style={{ color: 'red', marginTop: 12 }}>{error}</div>}
        {success && <div style={{ color: 'green', marginTop: 12 }}>{success}</div>}
      </form>
    </div>
  );
};

export default Enrollment; 