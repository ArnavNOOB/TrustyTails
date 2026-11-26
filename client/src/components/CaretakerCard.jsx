import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, MapPin, Briefcase, CheckCircle, ShieldCheck, MessageCircle, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const CaretakerCard = ({ caretaker, onBookClick }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleStartChat = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const res = await api.post('/conversations', { recipientId: caretaker._id });
      if (res.data.success) {
        navigate('/messages', { state: { selectedConversationId: res.data.data._id } });
      }
    } catch (err) {
      console.error('Failed to start chat:', err);
      navigate('/messages');
    }
  };

  const defaultAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400';

  return (
    <div
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        height: '100%',
        position: 'relative'
      }}
    >
      {/* Top Banner / Image Area */}
      <div style={{ position: 'relative', height: '180px', backgroundColor: '#F3EFEA' }}>
        <img
          src={caretaker.profileImage || defaultAvatar}
          alt={caretaker.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            display: 'flex',
            gap: '8px'
          }}
        >
          <span
            className={`badge ${
              caretaker.availabilityStatus === 'Available' ? 'badge-available' : 'badge-busy'
            }`}
            style={{ boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}
          >
            {caretaker.availabilityStatus || 'Available'}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Name and Rating */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {caretaker.name}
              <ShieldCheck size={18} color="var(--primary)" />
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              <MapPin size={14} color="var(--primary)" />
              <span>{caretaker.location || caretaker.city || 'Verified Caretaker'}</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              backgroundColor: '#FEF9EB',
              padding: '4px 8px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid #F6E2B3'
            }}
          >
            <Star size={14} fill="#E9C46A" color="#E9C46A" />
            <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#946C00' }}>
              {caretaker.averageRating ? caretaker.averageRating.toFixed(1) : '5.0'}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              ({caretaker.reviewCount || 0})
            </span>
          </div>
        </div>

        {/* Experience & Accepted pet tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '10px 0' }}>
          {caretaker.experience && (
            <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--secondary-light)', color: 'var(--secondary)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
              {caretaker.experience} exp
            </span>
          )}
          {caretaker.acceptedPetTypes && caretaker.acceptedPetTypes.map((type, idx) => (
            <span key={idx} style={{ fontSize: '0.75rem', backgroundColor: 'var(--accent-light)', color: 'var(--accent-dark)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
              {type}s
            </span>
          ))}
        </div>

        {/* Short introduction */}
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            lineHeight: '1.5',
            marginBottom: '16px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            flex: 1
          }}
        >
          {caretaker.introduction || 'Caring, dependable pet care professional eager to provide your pets with safe, loving attention.'}
        </p>

        {/* Services & Rate */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}
        >
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>
              ${caretaker.dailyRate || 65}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}> / day</span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Walking from</span>
            <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--secondary)' }}>
              ${caretaker.hourlyRate || 25}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}> / hr</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px' }}>
          <Link
            to={`/caretaker/${caretaker._id}`}
            className="btn btn-outline btn-sm"
            style={{ width: '100%' }}
          >
            View Profile
          </Link>

          {user?.role !== 'caretaker' && (
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  if (onBookClick) {
                    onBookClick(caretaker);
                  } else {
                    navigate(`/caretaker/${caretaker._id}?book=true`);
                  }
                }}
                className="btn btn-primary btn-sm"
                title="Book Now"
              >
                <Calendar size={15} /> Book
              </button>

              <button
                onClick={handleStartChat}
                className="btn btn-outline btn-sm"
                style={{ padding: '6px 10px', color: 'var(--secondary)' }}
                title="Send Message"
              >
                <MessageCircle size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaretakerCard;
