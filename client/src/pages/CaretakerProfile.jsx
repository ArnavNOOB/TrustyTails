import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Star, MapPin, ShieldCheck, Heart, Calendar, MessageSquare,
  Award, Clock, CheckCircle2, AlertCircle, User
} from 'lucide-react';
import BookingModal from '../components/BookingModal';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const CaretakerProfile = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [caretaker, setCaretaker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isBookingOpen, setIsBookingOpen] = useState(searchParams.get('book') === 'true');
  const [selectedServiceId, setSelectedServiceId] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/caretakers/${id}`);
        if (res.data.success) {
          setCaretaker(res.data.data);
        }
      } catch (err) {
        setError('Caretaker profile could not be found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  const handleStartChat = async () => {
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

  if (loading) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Loading profile...</p>
      </div>
    );
  }

  if (error || !caretaker) {
    return (
      <div className="page-wrapper container" style={{ paddingTop: '100px', textAlign: 'center' }}>
        <AlertCircle size={48} color="var(--danger)" style={{ margin: '0 auto 16px auto' }} />
        <h2>{error || 'Profile Not Found'}</h2>
        <button onClick={() => navigate('/find-caretakers')} className="btn btn-primary" style={{ marginTop: '16px' }}>
          Back to Caretakers
        </button>
      </div>
    );
  }

  const defaultAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400';

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: '60px' }}>
        {/* Profile Header Card */}
        <div
          className="card"
          style={{
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            margin: '30px 0',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          {/* Top cover banner */}
          <div
            style={{
              height: '140px',
              background: 'linear-gradient(135deg, var(--secondary) 0%, #6E5346 100%)',
              position: 'relative'
            }}
          />

          <div style={{ padding: '0 30px 30px 30px', marginTop: '-60px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: '20px'
              }}
            >
              {/* Avatar + Main Info */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
                <img
                  src={caretaker.profileImage || defaultAvatar}
                  alt={caretaker.name}
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '24px',
                    objectFit: 'cover',
                    border: '5px solid #FFFFFF',
                    boxShadow: 'var(--shadow-md)',
                    backgroundColor: '#FFFFFF'
                  }}
                />
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--secondary)' }}>
                      {caretaker.name}
                    </h1>
                    <ShieldCheck size={22} color="var(--primary)" title="Verified Caretaker" />
                    <span
                      className={`badge ${
                        caretaker.availabilityStatus === 'Available' ? 'badge-available' : 'badge-busy'
                      }`}
                    >
                      {caretaker.availabilityStatus || 'Available'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={16} color="var(--primary)" />
                      {caretaker.location || caretaker.city || 'Verified Location'}
                    </span>
                    <span>&bull;</span>
                    <span>{caretaker.experience || '3+ years'} Experience</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              {user?.role !== 'caretaker' && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={handleStartChat} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MessageSquare size={18} />
                    <span>Message</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedServiceId('');
                      setIsBookingOpen(true);
                    }}
                    className="btn btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Calendar size={18} />
                    <span>Book Now</span>
                  </button>
                </div>
              )}
            </div>

            {/* Rating pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'var(--background)',
                padding: '8px 16px',
                borderRadius: 'var(--radius-full)',
                marginTop: '20px',
                border: '1px solid var(--border-color)'
              }}
            >
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(caretaker.averageRating || 5) ? '#E9C46A' : 'none'}
                    color="#E9C46A"
                  />
                ))}
              </div>
              <span style={{ fontWeight: 800, color: 'var(--secondary)' }}>
                {caretaker.averageRating ? caretaker.averageRating.toFixed(1) : '5.0'}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                ({caretaker.reviews ? caretaker.reviews.length : (caretaker.reviewCount || 0)} client reviews)
              </span>
            </div>
          </div>
        </div>

        {/* Content Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          {/* Left Column: Bio, Services, Reviews */}
          <div>
            {/* About Caretaker */}
            <div className="card" style={{ padding: '28px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '14px' }}>
                About {caretaker.name.split(' ')[0]}
              </h2>
              <p style={{ color: 'var(--text-main)', lineHeight: '1.7', fontSize: '0.95rem', whiteSpace: 'pre-line' }}>
                {caretaker.introduction ||
                  'Passionate and dedicated pet professional providing loving, reliable care when you are away. Experienced in feeding schedules, gentle walking routines, play sessions, and providing a clean, nurturing environment.'}
              </p>

              <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--secondary)', alignSelf: 'center' }}>
                  Accepted Pet Types:
                </span>
                {caretaker.acceptedPetTypes?.map((type, i) => (
                  <span key={i} className="badge badge-accepted" style={{ textTransform: 'capitalize' }}>
                    {type}s
                  </span>
                ))}
              </div>
            </div>

            {/* Services Offered */}
            <div className="card" style={{ padding: '28px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '18px' }}>
                Services Offered & Rates
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {caretaker.services && caretaker.services.length > 0 ? (
                  caretaker.services.map((srv) => (
                    <div
                      key={srv._id}
                      style={{
                        padding: '18px',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '12px',
                        backgroundColor: '#FFFFFF'
                      }}
                    >
                      <div style={{ maxWidth: '440px' }}>
                        <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--secondary)', marginBottom: '4px' }}>
                          {srv.title}
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                          {srv.description}
                        </p>
                        <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                          {srv.supportedPetTypes?.map((p, idx) => (
                            <span key={idx} style={{ fontSize: '0.75rem', backgroundColor: 'var(--secondary-light)', color: 'var(--secondary)', padding: '2px 8px', borderRadius: '4px' }}>
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)' }}>
                          ${srv.price}{' '}
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                            /{srv.pricingUnit.replace('per ', '')}
                          </span>
                        </div>

                        {user?.role !== 'caretaker' && (
                          <button
                            onClick={() => {
                              setSelectedServiceId(srv._id);
                              setIsBookingOpen(true);
                            }}
                            className="btn btn-outline btn-sm"
                          >
                            Book This
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No individual services listed yet.</p>
                )}
              </div>
            </div>

            {/* Client Reviews */}
            <div className="card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '18px' }}>
                Client Reviews ({caretaker.reviews ? caretaker.reviews.length : 0})
              </h2>

              {caretaker.reviews && caretaker.reviews.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {caretaker.reviews.map((rev) => (
                    <div
                      key={rev._id}
                      style={{
                        paddingBottom: '16px',
                        borderBottom: '1px solid var(--border-color)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <img
                            src={rev.ownerId?.profileImage || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'}
                            alt={rev.ownerId?.name || 'Pet Owner'}
                            style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
                          />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--secondary)' }}>
                              {rev.ownerId?.name || 'Verified Pet Owner'}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {new Date(rev.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2px' }}>
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} size={14} fill="#E9C46A" color="#E9C46A" />
                          ))}
                        </div>
                      </div>

                      <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  No reviews yet. Be the first to book and share your feedback!
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Quick Booking Card / Safety & Trust */}
          <div>
            <div
              className="card"
              style={{
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '24px',
                position: 'sticky',
                top: '100px'
              }}
            >
              <div style={{ marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block' }}>Daily Sitting Rate</span>
                <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>
                  ${caretaker.dailyRate || 65}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}> / day</span>
              </div>

              {user?.role !== 'caretaker' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    onClick={() => {
                      setSelectedServiceId('');
                      setIsBookingOpen(true);
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '12px' }}
                  >
                    Request Booking
                  </button>

                  <button
                    onClick={handleStartChat}
                    className="btn btn-outline"
                    style={{ width: '100%', padding: '10px' }}
                  >
                    Send Direct Message
                  </button>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '10px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  You are viewing this profile as a Caretaker.
                </div>
              )}

              {/* Safety Badges */}
              <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem' }}>
                  <CheckCircle2 size={18} color="var(--accent)" />
                  <span>Verified Identity & Background</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem' }}>
                  <CheckCircle2 size={18} color="var(--accent)" />
                  <span>Conflict-Free Booking Guarantee</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem' }}>
                  <CheckCircle2 size={18} color="var(--accent)" />
                  <span>Secure Direct Messaging</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            caretaker={caretaker}
            preselectedServiceId={selectedServiceId}
            onClose={() => setIsBookingOpen(false)}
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

export default CaretakerProfile;
