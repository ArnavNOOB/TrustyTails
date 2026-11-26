import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, ShieldCheck, Heart, Clock, Award, MessageSquare,
  Sparkles, ArrowRight, Star, CheckCircle2, PawPrint, Users, Calendar
} from 'lucide-react';
import CaretakerCard from '../components/CaretakerCard';
import BookingModal from '../components/BookingModal';
import api from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const [featuredCaretakers, setFeaturedCaretakers] = useState([]);
  const [selectedCaretakerForBooking, setSelectedCaretakerForBooking] = useState(null);
  const [searchLocation, setSearchLocation] = useState('');

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const res = await api.get('/caretakers?sort=highest_rated');
        if (res.data.success) {
          setFeaturedCaretakers(res.data.data.slice(0, 3));
        }
      } catch (err) {
        console.error('Failed to load featured caretakers:', err);
      }
    };
    loadFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchLocation.trim()) {
      navigate(`/find-caretakers?location=${encodeURIComponent(searchLocation.trim())}`);
    } else {
      navigate('/find-caretakers');
    }
  };

  const services = [
    {
      title: 'Pet Sitting',
      desc: 'In-home continuous companion care, feeding, walks, and tender attention.',
      price: 'From $60/day',
      icon: <Heart size={28} color="var(--primary)" />,
      img: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=400'
    },
    {
      title: 'Dog Walking',
      desc: 'Energetic outdoor neighborhood walks and park exercise for 45-60 mins.',
      price: 'From $22/hour',
      icon: <PawPrint size={28} color="var(--accent)" />,
      img: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&q=80&w=400'
    },
    {
      title: 'Overnight Care',
      desc: '24-hour overnight stay at a pet-friendly home with garden and comfy bed.',
      price: 'From $75/night',
      icon: <Clock size={28} color="var(--secondary)" />,
      img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400'
    },
    {
      title: 'Special Needs Care',
      desc: 'Experienced caregivers skilled in medication administration and senior care.',
      price: 'From $80/day',
      icon: <Award size={28} color="var(--primary)" />,
      img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const testimonials = [
    {
      name: 'Emily Watson',
      role: 'Dog Mom to Buster',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      text: 'Leaving my golden retriever was always stressful until I found TrustyTails. David sent daily photo updates and treated Buster like family. I felt 100% peace of mind on my trip!',
      stars: 5
    },
    {
      name: 'Michael Torres',
      role: 'Cat Parent to Milo & Cleo',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      text: 'The booking process was instant and the real-time messaging made coordinating feeding times seamless. Finding trusted pet lovers in my city has never been this simple.',
      stars: 5
    },
    {
      name: 'Jessica Lee',
      role: 'Rescue Pup Parent',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      text: 'My rescue dog gets timid around strangers, but Elena had the patience and veterinary background to keep him calm. TrustyTails is now my go-to service every time I travel.',
      stars: 5
    }
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, var(--background) 100%)',
          padding: '70px 0 90px 0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '50px',
              alignItems: 'center'
            }}
          >
            {/* Left Hero Text */}
            <div className="fade-in">
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  marginBottom: '20px'
                }}
              >
                <Sparkles size={16} />
                <span>The Premier Two-Sided Pet Care Marketplace</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.3rem, 5vw, 3.4rem)',
                  fontWeight: 800,
                  color: 'var(--secondary)',
                  lineHeight: '1.15',
                  letterSpacing: '-1px',
                  marginBottom: '20px'
                }}
              >
                Because Your Pets Deserve the Best Care, <span style={{ color: 'var(--primary)' }}>Always.</span>
              </h1>

              <p
                style={{
                  fontSize: '1.1rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                  marginBottom: '32px',
                  maxWidth: '520px'
                }}
              >
                Going out of town or caught up with work? Find loving and trusted pet caretakers near you. Your furry friends are in safe hands with TrustyTails.
              </p>

              {/* Quick Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '8px',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '1.5px solid var(--border-color)',
                  maxWidth: '520px',
                  marginBottom: '28px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, paddingLeft: '14px' }}>
                  <Search size={20} color="var(--primary)" />
                  <input
                    type="text"
                    placeholder="Enter city or neighborhood (e.g. New York, Brooklyn)"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    style={{
                      border: 'none',
                      outline: 'none',
                      width: '100%',
                      fontSize: '0.95rem',
                      background: 'transparent'
                    }}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ padding: '10px 22px' }}>
                  Search
                </button>
              </form>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link to="/find-caretakers" className="btn btn-secondary btn-lg">
                  Find a Caretaker
                </Link>
                <Link to="/register?role=caretaker" className="btn btn-outline btn-lg">
                  Become a Caretaker
                </Link>
              </div>

              {/* Micro stats */}
              <div
                style={{
                  display: 'flex',
                  gap: '30px',
                  marginTop: '40px',
                  paddingTop: '24px',
                  borderTop: '1px solid var(--border-color)'
                }}
              >
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--secondary)' }}>100%</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Verified Caretakers</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>4.9 ★</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average Rating</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--secondary)' }}>24/7</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Direct Messaging</div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  borderRadius: '28px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lg)',
                  border: '8px solid #FFFFFF'
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=900"
                  alt="Pet owner with happy dog"
                  style={{ width: '100%', height: '480px', objectFit: 'cover', display: 'block' }}
                />
              </div>

              {/* Floating review card */}
              <div
                className="card"
                style={{
                  position: 'absolute',
                  bottom: '-24px',
                  left: '-20px',
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  boxShadow: 'var(--shadow-lg)',
                  maxWidth: '300px'
                }}
              >
                <div
                  style={{
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--secondary)' }}>
                    Safety First Always
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Every caretaker profile is personally reviewed & rated.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '90px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 60px auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Simple & Transparent
            </span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '8px' }}>
              How TrustyTails Works
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '10px' }}>
              Connecting loving pet parents with trustworthy local sitters in four easy steps.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '30px'
            }}
          >
            {[
              {
                step: '01',
                title: 'Add Your Pet',
                desc: 'Create detailed pet profiles with routines, allergies, feeding times, and medical notes.'
              },
              {
                step: '02',
                title: 'Discover Sitters',
                desc: 'Browse verified caretakers by location, service, ratings, and accepted pet types.'
              },
              {
                step: '03',
                title: 'Book & Connect',
                desc: 'Send booking requests, chat in real-time, coordinate meetups, and share care details.'
              },
              {
                step: '04',
                title: 'Enjoy Peace of Mind',
                desc: 'Receive live photo updates while you are away and leave a review once completed.'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  padding: '30px 24px',
                  borderRadius: 'var(--radius-lg)',
                  position: 'relative'
                }}
              >
                <div
                  style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: 'var(--primary-light)',
                    marginBottom: '12px',
                    fontFamily: 'monospace'
                  }}
                >
                  {item.step}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '8px' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CARETAKERS */}
      <section style={{ padding: '90px 0', backgroundColor: 'var(--background)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '40px',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            <div>
              <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Top-Rated Caregivers
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '6px' }}>
                Featured Pet Caretakers
              </h2>
            </div>
            <Link to="/find-caretakers" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>View All Caretakers</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px'
            }}
          >
            {featuredCaretakers.map((caretaker) => (
              <CaretakerCard
                key={caretaker._id}
                caretaker={caretaker}
                onBookClick={(c) => setSelectedCaretakerForBooking(c)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR PET-CARE SERVICES */}
      <section style={{ padding: '90px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 60px auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Tailored For Your Pets
            </span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '8px' }}>
              Popular Pet-Care Services
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '10px' }}>
              Whether you need a quick walk around the block or overnight companionship, our caretakers have you covered.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px'
            }}
          >
            {services.map((srv, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ height: '160px', overflow: 'hidden' }}>
                  <img
                    src={srv.img}
                    alt={srv.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ marginBottom: '14px' }}>{srv.icon}</div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '8px' }}>
                    {srv.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '16px', flex: 1 }}>
                    {srv.desc}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '14px' }}>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.95rem' }}>
                      {srv.price}
                    </span>
                    <Link to={`/find-caretakers?serviceType=${encodeURIComponent(srv.title)}`} style={{ color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Browse <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TRUSTYTAILS */}
      <section style={{ padding: '90px 0', backgroundColor: 'var(--secondary-light)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '50px',
              alignItems: 'center'
            }}
          >
            <div>
              <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Peace of Mind Guarantee
              </span>
              <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '8px', marginBottom: '20px' }}>
                Why Pet Parents Trust TrustyTails
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '30px' }}>
                Leaving your pet is hard. TrustyTails makes it easy by giving you complete transparency, verified qualifications, and direct communication every step of the way.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {[
                  {
                    title: 'Verified & Background-Checked Profiles',
                    desc: 'Every caretaker profile includes confirmed experience, verified location, and past client reviews.'
                  },
                  {
                    title: 'Real-Time Messaging with WebSockets',
                    desc: 'Chat directly with your pet giver before, during, and after bookings with instant updates.'
                  },
                  {
                    title: 'Conflict-Free Booking Protection',
                    desc: 'Our intelligent scheduler prevents double-bookings, ensuring dedicated attention for your pet.'
                  },
                  {
                    title: 'Transparent Pricing & No Hidden Fees',
                    desc: 'Clear hourly and daily rates set directly by caretakers with no surprises.'
                  }
                ].map((perk, i) => (
                  <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: 'var(--primary)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--secondary)' }}>
                        {perk.title}
                      </h4>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800"
                alt="Happy puppy"
                style={{
                  width: '100%',
                  borderRadius: '24px',
                  boxShadow: 'var(--shadow-lg)',
                  border: '6px solid #FFFFFF'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section style={{ padding: '90px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 60px auto' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Real Stories
            </span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginTop: '8px' }}>
              Loved by Pets and Their Humans
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px'
            }}
          >
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  padding: '30px',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={18} fill="#E9C46A" color="#E9C46A" />
                  ))}
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '24px', flex: 1 }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={t.avatar}
                    alt={t.name}
                    style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--secondary)' }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BECOME A CARETAKER CTA */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--primary)', color: '#FFFFFF' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <PawPrint size={48} style={{ margin: '0 auto 16px auto', opacity: 0.9 }} />
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px', letterSpacing: '-0.5px' }}>
            Love Pets? Turn Your Passion Into Income.
          </h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.95, lineHeight: '1.6', marginBottom: '32px' }}>
            Join TrustyTails as a verified pet caretaker. Set your own schedule, define your services, set your prices, and care for adorable companions in your community.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link
              to="/register?role=caretaker"
              className="btn btn-secondary btn-lg"
              style={{ backgroundColor: 'var(--secondary)', color: '#FFFFFF' }}
            >
              Become a Caretaker Today
            </Link>
            <Link
              to="/how-it-works"
              className="btn btn-outline btn-lg"
              style={{ backgroundColor: 'transparent', borderColor: '#FFFFFF', color: '#FFFFFF' }}
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {selectedCaretakerForBooking && (
        <BookingModal
          isOpen={!!selectedCaretakerForBooking}
          caretaker={selectedCaretakerForBooking}
          onClose={() => setSelectedCaretakerForBooking(null)}
        />
      )}
    </div>
  );
};

export default Home;
