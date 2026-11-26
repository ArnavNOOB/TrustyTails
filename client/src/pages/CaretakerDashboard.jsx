import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, Clock, DollarSign, Star, CheckCircle, XCircle,
  Play, CheckCircle2, User, Award, ShieldCheck, MessageSquare, ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const CaretakerDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchCaretakerData = async () => {
    try {
      const res = await api.get('/bookings/requests');
      if (res.data.success) {
        setBookings(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load caretaker bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaretakerData();
  }, []);

  const handleUpdateStatus = async (bookingId, status) => {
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

  const totalRequests = bookings.length;
  const pendingRequests = bookings.filter((b) => b.status === 'Pending').length;
  const acceptedBookings = bookings.filter((b) => ['Accepted', 'Confirmed', 'In Progress'].includes(b.status)).length;
  const completedServices = bookings.filter((b) => b.status === 'Completed').length;
  const totalEarnings = bookings
    .filter((b) => ['Accepted', 'Confirmed', 'In Progress', 'Completed'].includes(b.status))
    .reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'badge-pending';
      case 'Accepted':
      case 'Confirmed':
        return 'badge-confirmed';
      case 'In Progress':
        return 'badge-inprogress';
      case 'Completed':
        return 'badge-completed';
      default:
        return 'badge-cancelled';
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: '60px' }}>
        {/* Welcome Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '30px 0 28px 0',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>
              Caretaker Portal: Welcome, {user?.name}! ⭐
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
              Manage incoming booking requests, your service rates, and client pet care.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/my-services" className="btn btn-primary">
              Manage Services
            </Link>
            <Link to="/profile" className="btn btn-outline">
              Edit Profile & Rates
            </Link>
          </div>
        </div>

        {/* Metric Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '18px',
            marginBottom: '36px'
          }}
        >
          <div className="card" style={{ padding: '20px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Earnings</span>
              <div style={{ backgroundColor: 'var(--success-light)', padding: '8px', borderRadius: '10px' }}>
                <DollarSign size={20} color="var(--success)" />
              </div>
            </div>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--success)', marginTop: '8px' }}>
              ${totalEarnings}
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>From active & completed bookings</span>
          </div>

          <div className="card" style={{ padding: '20px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Pending Requests</span>
              <div style={{ backgroundColor: 'var(--warning-light)', padding: '8px', borderRadius: '10px' }}>
                <Clock size={20} color="#B45309" />
              </div>
            </div>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '8px' }}>
              {pendingRequests}
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Requires your review</span>
          </div>

          <div className="card" style={{ padding: '20px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Accepted Bookings</span>
              <div style={{ backgroundColor: 'var(--primary-light)', padding: '8px', borderRadius: '10px' }}>
                <Calendar size={20} color="var(--primary)" />
              </div>
            </div>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '8px' }}>
              {acceptedBookings}
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Scheduled & In Progress</span>
          </div>

          <div className="card" style={{ padding: '20px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Completed Services</span>
              <div style={{ backgroundColor: 'var(--accent-light)', padding: '8px', borderRadius: '10px' }}>
                <CheckCircle2 size={20} color="var(--accent)" />
              </div>
            </div>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '8px' }}>
              {completedServices}
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Fulfilled sits & walks</span>
          </div>

          <div className="card" style={{ padding: '20px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Average Rating</span>
              <div style={{ backgroundColor: '#FEF9EB', padding: '8px', borderRadius: '10px' }}>
                <Star size={20} fill="#E9C46A" color="#E9C46A" />
              </div>
            </div>
            <div style={{ fontSize: '1.9rem', fontWeight: 800, color: '#946C00', marginTop: '8px' }}>
              {user?.averageRating ? user.averageRating.toFixed(1) : '5.0'} ★
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Based on verified reviews</span>
          </div>
        </div>

        {/* Requests & Bookings Table / Cards */}
        <div className="card" style={{ padding: '28px', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)' }}>
                Booking Requests & Client Bookings
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Review details, pet medical needs, and manage booking progress.
              </p>
            </div>
          </div>

          {bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--text-muted)' }}>
              <Calendar size={48} color="var(--border-color)" style={{ margin: '0 auto 12px auto' }} />
              <p style={{ fontSize: '1rem', fontWeight: 600 }}>No booking requests yet.</p>
              <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                Make sure your profile and services are set up so pet owners can discover you!
              </p>
              <Link to="/my-services" className="btn btn-primary btn-sm" style={{ marginTop: '16px' }}>
                Manage Services
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    backgroundColor: booking.status === 'Pending' ? '#FFFDF9' : '#FFFFFF'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                    {/* Owner & Pet Info */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <img
                        src={booking.petId?.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200'}
                        alt={booking.petId?.name || 'Pet'}
                        style={{ width: '56px', height: '56px', borderRadius: '14px', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--secondary)' }}>
                            {booking.petId?.name}
                          </span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            ({booking.petId?.breed || booking.petId?.type}, {booking.petId?.age} yrs, {booking.petId?.gender})
                          </span>
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          Owner: <strong>{booking.ownerId?.name}</strong> &bull; {booking.ownerId?.phone || booking.ownerId?.email}
                        </div>
                      </div>
                    </div>

                    {/* Amount & Status Badge */}
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '4px' }}>
                        ${booking.totalAmount}
                      </div>
                      <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  {/* Booking Specifics */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '12px',
                      padding: '12px 14px',
                      backgroundColor: 'var(--background)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.85rem'
                    }}
                  >
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Service:</span>
                      <strong>{booking.serviceId?.title}</strong> (${booking.serviceId?.price} {booking.serviceId?.pricingUnit})
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Dates:</span>
                      <strong>
                        {new Date(booking.startDate).toLocaleDateString()} &rarr; {new Date(booking.endDate).toLocaleDateString()}
                      </strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Time Window:</span>
                      <strong>{booking.startTime || '09:00 AM'} - {booking.endTime || '06:00 PM'}</strong>
                    </div>
                  </div>

                  {/* Special requirements & instructions */}
                  {(booking.instructions || booking.specialCareRequirements || booking.petId?.specialRequirements) && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', backgroundColor: '#FAF6F0', padding: '10px 14px', borderRadius: 'var(--radius-sm)' }}>
                      {booking.instructions && <div><strong>Instructions:</strong> {booking.instructions}</div>}
                      {booking.specialCareRequirements && <div><strong>Special Care:</strong> {booking.specialCareRequirements}</div>}
                      {booking.petId?.medicalInformation && <div><strong>Medical Notes:</strong> {booking.petId.medicalInformation}</div>}
                    </div>
                  )}

                  {/* Caretaker Action Controls */}
                  <div
                    style={{
                      borderTop: '1px solid var(--border-color)',
                      paddingTop: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '10px'
                    }}
                  >
                    <Link
                      to="/messages"
                      state={{ recipientId: booking.ownerId?._id }}
                      className="btn btn-outline btn-sm"
                      style={{ gap: '6px' }}
                    >
                      <MessageSquare size={14} /> Chat with {booking.ownerId?.name?.split(' ')[0]}
                    </Link>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      {booking.status === 'Pending' && (
                        <>
                          <button
                            disabled={actionLoading}
                            onClick={() => handleUpdateStatus(booking._id, 'Accepted')}
                            className="btn btn-primary btn-sm"
                            style={{ gap: '4px' }}
                          >
                            <CheckCircle size={14} /> Accept Request
                          </button>
                          <button
                            disabled={actionLoading}
                            onClick={() => handleUpdateStatus(booking._id, 'Rejected')}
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
                          onClick={() => handleUpdateStatus(booking._id, 'In Progress')}
                          className="btn btn-accent btn-sm"
                          style={{ gap: '4px' }}
                        >
                          <Play size={14} /> Start Service (In Progress)
                        </button>
                      )}

                      {booking.status === 'In Progress' && (
                        <button
                          disabled={actionLoading}
                          onClick={() => handleUpdateStatus(booking._id, 'Completed')}
                          className="btn btn-primary btn-sm"
                          style={{ gap: '4px', backgroundColor: 'var(--success)' }}
                        >
                          <CheckCircle2 size={14} /> Mark as Completed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaretakerDashboard;
