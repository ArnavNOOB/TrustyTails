import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PawPrint, Calendar, Clock, CheckCircle2, AlertCircle, Plus,
  Search, MessageSquare, ArrowRight, Star
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ReviewModal from '../components/ReviewModal';
import api from '../services/api';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [pets, setPets] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewBooking, setReviewBooking] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const [petsRes, bookingsRes, chatsRes] = await Promise.all([
        api.get('/pets/my-pets'),
        api.get('/bookings/my-bookings'),
        api.get('/conversations')
      ]);

      if (petsRes.data.success) setPets(petsRes.data.data);
      if (bookingsRes.data.success) setBookings(bookingsRes.data.data);
      if (chatsRes.data.success) setConversations(chatsRes.data.data);
    } catch (err) {
      console.error('Failed to load owner dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalPets = pets.length;
  const pendingRequests = bookings.filter((b) => b.status === 'Pending').length;
  const upcomingBookings = bookings.filter((b) => ['Accepted', 'Confirmed', 'In Progress'].includes(b.status)).length;
  const completedBookings = bookings.filter((b) => b.status === 'Completed').length;

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const res = await api.patch(`/bookings/${bookingId}/status`, { status: 'Cancelled' });
      if (res.data.success) {
        setBookings((prev) => prev.map((b) => (b._id === bookingId ? { ...b, status: 'Cancelled' } : b)));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    }
  };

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
              Welcome back, {user?.name?.split(' ')[0]}! 🐾
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
              Here is what is happening with your pets and caretaker bookings.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to="/find-caretakers" className="btn btn-primary">
              <Search size={16} /> Find Caretakers
            </Link>
            <Link to="/my-pets" className="btn btn-outline">
              <Plus size={16} /> Add Pet
            </Link>
          </div>
        </div>

        {/* Dashboard Statistics Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            marginBottom: '36px'
          }}
        >
          <div className="card" style={{ padding: '22px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Registered Pets</span>
              <div style={{ backgroundColor: 'var(--primary-light)', padding: '8px', borderRadius: '10px' }}>
                <PawPrint size={20} color="var(--primary)" />
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '10px' }}>
              {totalPets}
            </div>
            <Link to="/my-pets" style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
              Manage pets &rarr;
            </Link>
          </div>

          <div className="card" style={{ padding: '22px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Upcoming Bookings</span>
              <div style={{ backgroundColor: 'var(--accent-light)', padding: '8px', borderRadius: '10px' }}>
                <Calendar size={20} color="var(--accent)" />
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '10px' }}>
              {upcomingBookings}
            </div>
            <Link to="/bookings" style={{ fontSize: '0.8rem', color: 'var(--accent-dark)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
              View schedule &rarr;
            </Link>
          </div>

          <div className="card" style={{ padding: '22px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Pending Requests</span>
              <div style={{ backgroundColor: 'var(--warning-light)', padding: '8px', borderRadius: '10px' }}>
                <Clock size={20} color="#B45309" />
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '10px' }}>
              {pendingRequests}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
              Awaiting caretaker approval
            </span>
          </div>

          <div className="card" style={{ padding: '22px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Completed Bookings</span>
              <div style={{ backgroundColor: 'var(--success-light)', padding: '8px', borderRadius: '10px' }}>
                <CheckCircle2 size={20} color="var(--success)" />
              </div>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '10px' }}>
              {completedBookings}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
              Successful services
            </span>
          </div>
        </div>

        {/* Main Content Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          {/* Left: Recent Bookings */}
          <div>
            <div
              className="card"
              style={{
                padding: '26px',
                borderRadius: 'var(--radius-md)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  Recent Bookings & Activity
                </h2>
                <Link to="/bookings" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                  View All &rarr;
                </Link>
              </div>

              {bookings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 10px', color: 'var(--text-muted)' }}>
                  <Calendar size={40} color="var(--border-color)" style={{ margin: '0 auto 12px auto' }} />
                  <p style={{ fontSize: '0.95rem', fontWeight: 600 }}>No bookings yet.</p>
                  <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>Find a trusted caretaker for your upcoming trip!</p>
                  <Link to="/find-caretakers" className="btn btn-primary btn-sm" style={{ marginTop: '16px' }}>
                    Browse Caretakers
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {bookings.slice(0, 4).map((booking) => (
                    <div
                      key={booking._id}
                      style={{
                        padding: '16px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '12px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <img
                          src={booking.caretakerId?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                          alt={booking.caretakerId?.name || 'Caretaker'}
                          style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--secondary)' }}>
                            {booking.serviceId?.title} for {booking.petId?.name}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            with {booking.caretakerId?.name} &bull; {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                          {booking.status}
                        </span>

                        <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--primary)' }}>
                          ${booking.totalAmount}
                        </span>

                        {booking.status === 'Completed' && (
                          <button
                            onClick={() => setReviewBooking(booking)}
                            className="btn btn-outline btn-sm"
                            style={{ padding: '4px 10px', fontSize: '0.75rem', gap: '4px' }}
                          >
                            <Star size={12} fill="#E9C46A" color="#E9C46A" /> Review
                          </button>
                        )}

                        {['Pending', 'Accepted'].includes(booking.status) && (
                          <button
                            onClick={() => handleCancelBooking(booking._id)}
                            className="btn btn-danger btn-sm"
                            style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Quick Pets & Messages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Quick Pets preview */}
            <div className="card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  Your Pets ({pets.length})
                </h3>
                <Link to="/my-pets" style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600 }}>
                  Manage
                </Link>
              </div>

              {pets.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  No pets registered yet.
                  <Link to="/my-pets" className="btn btn-outline btn-sm" style={{ display: 'block', marginTop: '10px' }}>
                    + Add Your First Pet
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {pets.map((pet) => (
                    <div
                      key={pet._id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '10px',
                        backgroundColor: 'var(--background)',
                        borderRadius: 'var(--radius-sm)'
                      }}
                    >
                      <img
                        src={pet.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200'}
                        alt={pet.name}
                        style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover' }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--secondary)' }}>
                          {pet.name}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {pet.breed || pet.type} &bull; {pet.age} years old
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Chat preview */}
            <div className="card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  Recent Messages
                </h3>
                <Link to="/messages" style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600 }}>
                  Open Chat
                </Link>
              </div>

              {conversations.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '10px 0' }}>
                  No active conversations yet.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {conversations.slice(0, 3).map((conv) => (
                    <Link
                      key={conv._id}
                      to="/messages"
                      state={{ selectedConversationId: conv._id }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid var(--border-color)',
                        textDecoration: 'none'
                      }}
                    >
                      <img
                        src={conv.otherParticipant?.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                        alt={conv.otherParticipant?.name || 'User'}
                        style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--secondary)' }}>
                          {conv.otherParticipant?.name}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {conv.lastMessageText || 'Chat started'}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Review Modal */}
        {reviewBooking && (
          <ReviewModal
            isOpen={!!reviewBooking}
            booking={reviewBooking}
            onClose={() => setReviewBooking(null)}
            onReviewSubmitted={() => fetchDashboardData()}
          />
        )}
      </div>

      <style>{`
        @media (max-width: 850px) {
          div[style*="grid-template-columns: 2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default OwnerDashboard;
