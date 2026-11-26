import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, CheckCircle2, XCircle, MessageSquare, AlertCircle,
  Clock, ShieldCheck, Heart, User
} from 'lucide-react';
import api from '../services/api';

const CaretakerRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/requests');
      if (res.data.success) {
        // Filter pending requests primarily, or sort pending to top
        const pending = res.data.data.filter((b) => b.status === 'Pending');
        setRequests(pending);
      }
    } catch (err) {
      console.error('Failed to load booking requests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleUpdateStatus = async (bookingId, status) => {
    setActionLoading(true);
    try {
      const res = await api.patch(`/bookings/${bookingId}/status`, { status });
      if (res.data.success) {
        setRequests(requests.filter((r) => r._id !== bookingId));
      }
    } catch (err) {
      alert(err.response?.data?.message || `Failed to update request to ${status}`);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: '60px' }}>
        {/* Header */}
        <div style={{ margin: '30px 0 24px 0' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>
            Booking Requests
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
            Review incoming requests from pet parents and accept or decline based on your schedule.
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            Loading incoming requests...
          </div>
        ) : requests.length === 0 ? (
          <div
            className="card"
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <CheckCircle2 size={48} color="var(--accent)" style={{ margin: '0 auto 16px auto' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--secondary)' }}>
              All Caught Up!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '380px', margin: '4px auto 20px auto' }}>
              You currently have no pending booking requests. When an owner requests your care, it will appear here.
            </p>
            <Link to="/bookings" className="btn btn-outline">
              View All Bookings & History
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {requests.map((booking) => (
              <div
                key={booking._id}
                className="card"
                style={{
                  padding: '24px',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  border: '1.5px solid var(--warning)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img
                      src={booking.petId?.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200'}
                      alt={booking.petId?.name || 'Pet'}
                      style={{ width: '60px', height: '60px', borderRadius: '14px', objectFit: 'cover' }}
                    />
                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>
                        {booking.serviceId?.title} for {booking.petId?.name}
                      </h3>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Requested by <strong>{booking.ownerId?.name}</strong> &bull; {booking.ownerId?.phone || booking.ownerId?.email}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '4px' }}>
                      ${booking.totalAmount}
                    </div>
                    <span className="badge badge-pending">Action Required</span>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '14px',
                    padding: '14px 18px',
                    backgroundColor: 'var(--background)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.88rem'
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Requested Dates:</span>
                    <strong>
                      {new Date(booking.startDate).toLocaleDateString()} &rarr; {new Date(booking.endDate).toLocaleDateString()}
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Daily Schedule:</span>
                    <strong>{booking.startTime || '09:00 AM'} to {booking.endTime || '06:00 PM'}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Pet Profile:</span>
                    <strong>
                      {booking.petId?.breed || booking.petId?.type} ({booking.petId?.age} yrs, {booking.petId?.gender})
                    </strong>
                  </div>
                </div>

                {/* Notes */}
                {(booking.instructions || booking.specialCareRequirements || booking.petId?.medicalInformation) && (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', padding: '12px 14px', backgroundColor: '#FAF6F0', borderRadius: '6px' }}>
                    {booking.instructions && <div><strong>Care Instructions:</strong> {booking.instructions}</div>}
                    {booking.specialCareRequirements && <div><strong>Special Care:</strong> {booking.specialCareRequirements}</div>}
                    {booking.petId?.medicalInformation && <div><strong>Pet Medical Info:</strong> {booking.petId.medicalInformation}</div>}
                  </div>
                )}

                {/* Actions */}
                <div
                  style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <Link
                    to="/messages"
                    state={{ recipientId: booking.ownerId?._id }}
                    className="btn btn-outline btn-sm"
                    style={{ gap: '6px' }}
                  >
                    <MessageSquare size={14} /> Message {booking.ownerId?.name?.split(' ')[0]}
                  </Link>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      disabled={actionLoading}
                      onClick={() => handleUpdateStatus(booking._id, 'Accepted')}
                      className="btn btn-primary"
                      style={{ padding: '8px 18px', gap: '6px' }}
                    >
                      <CheckCircle2 size={16} /> Accept Request
                    </button>
                    <button
                      disabled={actionLoading}
                      onClick={() => handleUpdateStatus(booking._id, 'Rejected')}
                      className="btn btn-danger"
                      style={{ padding: '8px 18px', gap: '6px' }}
                    >
                      <XCircle size={16} /> Decline
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CaretakerRequests;
