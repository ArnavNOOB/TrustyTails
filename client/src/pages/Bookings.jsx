import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar, Clock, DollarSign, CheckCircle2, XCircle, AlertCircle,
  Play, Star, MessageSquare, ArrowRight, ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ReviewModal from '../components/ReviewModal';
import api from '../services/api';

const Bookings = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');
  const [reviewBooking, setReviewBooking] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const endpoint = user?.role === 'caretaker' ? '/bookings/requests' : '/bookings/my-bookings';
      const res = await api.get(endpoint);
      if (res.data.success) {
        setBookings(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleStatusChange = async (bookingId, status) => {
    if (status === 'Cancelled' && !window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }
    setActionLoading(true);
    try {
      const res = await api.patch(`/bookings/${bookingId}/status`, { status });
      if (res.data.success) {
        setBookings((prev) =>
          prev.map((b) => (b._id === bookingId ? res.data.data : b))
        );
      }
    } catch (err) {
      alert(err.response?.data?.message || `Failed to update booking to ${status}`);
    } finally {
      setActionLoading(false);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (filterStatus === 'All') return true;
    if (filterStatus === 'Upcoming') return ['Accepted', 'Confirmed', 'In Progress'].includes(b.status);
    return b.status === filterStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return <span className="badge badge-pending">Pending</span>;
      case 'Accepted':
      case 'Confirmed':
        return <span className="badge badge-confirmed">{status}</span>;
      case 'In Progress':
        return <span className="badge badge-inprogress">In Progress</span>;
      case 'Completed':
        return <span className="badge badge-completed">Completed</span>;
      default:
        return <span className="badge badge-rejected">{status}</span>;
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: '60px' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '30px 0 24px 0',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>
              {user?.role === 'caretaker' ? 'Client Bookings' : 'My Pet Bookings'}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
              Track reservation statuses, communicate with sitters, and view service details.
            </p>
          </div>

          {user?.role === 'owner' && (
            <Link to="/find-caretakers" className="btn btn-primary">
              Book a Caretaker
            </Link>
          )}
        </div>

        {/* Filter Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '8px',
            marginBottom: '26px'
          }}
        >
          {['All', 'Upcoming', 'Pending', 'In Progress', 'Completed', 'Cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterStatus(tab)}
              style={{
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                fontWeight: filterStatus === tab ? 700 : 500,
                fontSize: '0.85rem',
                backgroundColor: filterStatus === tab ? 'var(--primary)' : '#FFFFFF',
                color: filterStatus === tab ? '#FFFFFF' : 'var(--text-muted)',
                border: '1px solid var(--border-color)',
                whiteSpace: 'nowrap'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            Loading bookings...
          </div>
        ) : filteredBookings.length === 0 ? (
          <div
            className="card"
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <Calendar size={48} color="var(--border-color)" style={{ margin: '0 auto 16px auto' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--secondary)' }}>
              No {filterStatus !== 'All' ? filterStatus : ''} Bookings Found
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px', maxWidth: '380px', margin: '4px auto 20px auto' }}>
              {user?.role === 'owner'
                ? 'Ready for your next getaway? Find and book loving pet sitters near you.'
                : 'Booking requests from pet parents will appear here.'}
            </p>
            {user?.role === 'owner' && (
              <Link to="/find-caretakers" className="btn btn-primary">
                Find Caretakers
              </Link>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {filteredBookings.map((booking) => {
              const otherUser = user?.role === 'caretaker' ? booking.ownerId : booking.caretakerId;

              return (
                <div
                  key={booking._id}
                  className="card"
                  style={{
                    padding: '24px',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px'
                  }}
                >
                  {/* Top Bar */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <img
                        src={booking.petId?.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200'}
                        alt={booking.petId?.name || 'Pet'}
                        style={{ width: '60px', height: '60px', borderRadius: '14px', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>
                            {booking.serviceId?.title} for {booking.petId?.name}
                          </h3>
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {user?.role === 'caretaker' ? 'Pet Parent' : 'Caretaker'}: <strong>{otherUser?.name}</strong> &bull; {otherUser?.phone || otherUser?.email}
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '4px' }}>
                        ${booking.totalAmount}
                      </div>
                      {getStatusBadge(booking.status)}
                    </div>
                  </div>

                  {/* Date & Service Specifications */}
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
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Dates:</span>
                      <strong>
                        {new Date(booking.startDate).toLocaleDateString()} &rarr; {new Date(booking.endDate).toLocaleDateString()}
                      </strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Daily Schedule:</span>
                      <strong>{booking.startTime || '09:00 AM'} to {booking.endTime || '06:00 PM'}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.8rem' }}>Pet Details:</span>
                      <strong>
                        {booking.petId?.breed || booking.petId?.type} ({booking.petId?.age} yrs, {booking.petId?.gender})
                      </strong>
                    </div>
                  </div>

                  {/* Special requirements */}
                  {(booking.instructions || booking.specialCareRequirements) && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', padding: '10px 14px', backgroundColor: '#FAF6F0', borderRadius: '6px' }}>
                      {booking.instructions && <div><strong>Care Notes:</strong> {booking.instructions}</div>}
                      {booking.specialCareRequirements && <div><strong>Special Care:</strong> {booking.specialCareRequirements}</div>}
                    </div>
                  )}

                  {/* Actions Row */}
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
                      state={{ recipientId: otherUser?._id }}
                      className="btn btn-outline btn-sm"
                      style={{ gap: '6px' }}
                    >
                      <MessageSquare size={15} /> Chat with {otherUser?.name?.split(' ')[0]}
                    </Link>

                    {/* Role specific status actions */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {/* Owner actions */}
                      {user?.role === 'owner' && (
                        <>
                          {['Pending', 'Accepted'].includes(booking.status) && (
                            <button
                              disabled={actionLoading}
                              onClick={() => handleStatusChange(booking._id, 'Cancelled')}
                              className="btn btn-danger btn-sm"
                            >
                              Cancel Booking
                            </button>
                          )}

                          {booking.status === 'Completed' && (
                            <button
                              onClick={() => setReviewBooking(booking)}
                              className="btn btn-primary btn-sm"
                              style={{ gap: '6px' }}
                            >
                              <Star size={14} fill="#FFF" /> Leave Review
                            </button>
                          )}
                        </>
                      )}

                      {/* Caretaker actions */}
                      {user?.role === 'caretaker' && (
                        <>
                          {booking.status === 'Pending' && (
                            <>
                              <button
                                disabled={actionLoading}
                                onClick={() => handleStatusChange(booking._id, 'Accepted')}
                                className="btn btn-primary btn-sm"
                                style={{ gap: '4px' }}
                              >
                                <CheckCircle2 size={14} /> Accept Request
                              </button>
                              <button
                                disabled={actionLoading}
                                onClick={() => handleStatusChange(booking._id, 'Rejected')}
                                className="btn btn-danger btn-sm"
                                style={{ gap: '4px' }}
                              >
                                <XCircle size={14} /> Reject
                              </button>
                            </>
                          )}

                          {booking.status === 'Accepted' && (
                            <button
                              disabled={actionLoading}
                              onClick={() => handleStatusChange(booking._id, 'In Progress')}
                              className="btn btn-accent btn-sm"
                              style={{ gap: '4px' }}
                            >
                              <Play size={14} /> Mark In Progress
                            </button>
                          )}

                          {booking.status === 'In Progress' && (
                            <button
                              disabled={actionLoading}
                              onClick={() => handleStatusChange(booking._id, 'Completed')}
                              className="btn btn-primary btn-sm"
                              style={{ gap: '4px', backgroundColor: 'var(--success)' }}
                            >
                              <CheckCircle2 size={14} /> Mark as Completed
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Review Modal */}
        {reviewBooking && (
          <ReviewModal
            isOpen={!!reviewBooking}
            booking={reviewBooking}
            onClose={() => setReviewBooking(null)}
            onReviewSubmitted={() => fetchBookings()}
          />
        )}
      </div>
    </div>
  );
};

export default Bookings;
