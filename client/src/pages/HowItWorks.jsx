import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PawPrint, UserCheck, Search, Calendar, MessageSquare,
  Smile, ShieldCheck, DollarSign, Award, ArrowRight
} from 'lucide-react';

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('owner');

  const ownerSteps = [
    {
      num: '01',
      title: 'Create Your Account',
      desc: 'Register as a Pet Owner in under 60 seconds with your email and basic location.',
      icon: <UserCheck size={28} color="var(--primary)" />
    },
    {
      num: '02',
      title: 'Add Your Pet Profiles',
      desc: 'Tell us about your dogs, cats, or other animals: age, breed, dietary routines, medical notes, and vaccination certificates.',
      icon: <PawPrint size={28} color="var(--accent)" />
    },
    {
      num: '03',
      title: 'Find a Suitable Caretaker',
      desc: 'Search by neighborhood, filter by service type (walking, sitting, overnight), budget, and verified reviews.',
      icon: <Search size={28} color="var(--secondary)" />
    },
    {
      num: '04',
      title: 'Send a Booking Request',
      desc: 'Pick your dates and times. Our system calculates the exact price and checks for conflicting dates automatically.',
      icon: <Calendar size={28} color="var(--primary)" />
    },
    {
      num: '05',
      title: 'Chat & Coordinate',
      desc: 'Use real-time Socket.io chat to ask questions, align on feeding instructions, and arrange key handover.',
      icon: <MessageSquare size={28} color="var(--accent)" />
    },
    {
      num: '06',
      title: 'Enjoy Peace of Mind & Review',
      desc: 'Relax while away knowing your pet is loved. Once completed, leave a verified review to help the community.',
      icon: <Smile size={28} color="var(--primary)" />
    }
  ];

  const caretakerSteps = [
    {
      num: '01',
      title: 'Register as a Caretaker',
      desc: 'Sign up, specify your city, and select "Pet Caretaker" as your role.',
      icon: <UserCheck size={28} color="var(--primary)" />
    },
    {
      num: '02',
      title: 'Create Your Profile',
      desc: 'Showcase your experience with animals, your home environment (e.g. fenced yard, quiet space), and certifications.',
      icon: <ShieldCheck size={28} color="var(--accent)" />
    },
    {
      num: '03',
      title: 'List Services & Pricing',
      desc: 'Offer Dog Walking, Pet Sitting, Overnight Care, Day Care, or Special Needs care. Set your own hourly and daily rates.',
      icon: <DollarSign size={28} color="var(--secondary)" />
    },
    {
      num: '04',
      title: 'Receive Booking Requests',
      desc: 'Get instant notifications when pet parents request your care. Review dates, pet medical info, and accept or decline.',
      icon: <Calendar size={28} color="var(--primary)" />
    },
    {
      num: '05',
      title: 'Care for Pets & Update Owners',
      desc: 'Provide wonderful care! Chat in real-time, send photo updates, and track the booking status to completion.',
      icon: <HeartIcon size={28} color="var(--accent)" />
    },
    {
      num: '06',
      title: 'Earn Income & Build Reputation',
      desc: 'Collect 100% of your earnings, accumulate 5-star reviews, and become a top-rated sitter in your city.',
      icon: <Award size={28} color="var(--primary)" />
    }
  ];

  function HeartIcon({ size, color }) {
    return <PawPrint size={size} color={color} />;
  }

  const stepsToRender = activeTab === 'owner' ? ownerSteps : caretakerSteps;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, var(--background) 100%)',
          padding: '60px 0 50px 0',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '720px' }}>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 2.8rem)', fontWeight: 800, color: 'var(--secondary)' }}>
            How TrustyTails Works
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '10px', lineHeight: '1.6' }}>
            A transparent two-sided marketplace designed to make pet sitting simple, safe, and stress-free for everyone.
          </p>

          {/* Role Toggle */}
          <div
            style={{
              display: 'inline-flex',
              backgroundColor: '#FFFFFF',
              padding: '6px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)',
              marginTop: '30px'
            }}
          >
            <button
              onClick={() => setActiveTab('owner')}
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700,
                fontSize: '0.95rem',
                backgroundColor: activeTab === 'owner' ? 'var(--primary)' : 'transparent',
                color: activeTab === 'owner' ? '#FFFFFF' : 'var(--text-muted)',
                transition: 'all 0.2s'
              }}
            >
              For Pet Owners
            </button>
            <button
              onClick={() => setActiveTab('caretaker')}
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700,
                fontSize: '0.95rem',
                backgroundColor: activeTab === 'caretaker' ? 'var(--secondary)' : 'transparent',
                color: activeTab === 'caretaker' ? '#FFFFFF' : 'var(--text-muted)',
                transition: 'all 0.2s'
              }}
            >
              For Pet Caretakers
            </button>
          </div>
        </div>
      </section>

      {/* Steps Grid */}
      <section style={{ padding: '60px 0 90px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '30px'
            }}
          >
            {stepsToRender.map((step, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  padding: '32px 28px',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                  <div
                    style={{
                      backgroundColor: 'var(--background)',
                      padding: '12px',
                      borderRadius: '14px',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {step.icon}
                  </div>
                  <div
                    style={{
                      fontSize: '1.8rem',
                      fontWeight: 800,
                      color: 'var(--border-color)',
                      fontFamily: 'monospace'
                    }}
                  >
                    {step.num}
                  </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '10px' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.6', flex: 1 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Action */}
          <div style={{ textAlign: 'center', marginTop: '60px' }}>
            <Link
              to={activeTab === 'owner' ? '/register?role=owner' : '/register?role=caretaker'}
              className="btn btn-primary btn-lg"
            >
              {activeTab === 'owner' ? 'Register as Pet Owner' : 'Become a Caretaker'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
