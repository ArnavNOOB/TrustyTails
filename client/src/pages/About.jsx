import React from 'react';
import { Link } from 'react-router-dom';
import {
  PawPrint, Heart, ShieldCheck, Users, Award, Smile,
  Sparkles, CheckCircle2, ArrowRight
} from 'lucide-react';

const About = () => {
  return (
    <div className="page-wrapper">
      {/* Hero Header */}
      <section
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, var(--background) 100%)',
          padding: '70px 0 60px 0',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '800px' }}>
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
              marginBottom: '16px'
            }}
          >
            <Sparkles size={16} /> Our Mission & Values
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: 'var(--secondary)',
              lineHeight: '1.2',
              marginBottom: '18px'
            }}
          >
            "Your Pets Deserve Care, Even When You're Away."
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
            TrustyTails was founded to bridge the gap between busy pet parents and compassionate, verified animal lovers. We believe no pet should ever feel lonely or neglected when their owners are away.
          </p>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section style={{ padding: '60px 0 80px 0', backgroundColor: '#FFFFFF' }}>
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
                The TrustyTails Story
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', margin: '10px 0 18px 0' }}>
                Built by Pet Lovers, for Pet Lovers.
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '16px' }}>
                Every pet parent knows the pit in their stomach when booking flights or staying late at work: <em>Who will walk the dog? Who will feed the cat their evening medication? Will they get enough affection?</em>
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '24px' }}>
                We built TrustyTails as a modern, two-sided marketplace where trust is the core currency. By combining background checks, transparent pricing, verified client reviews, and instant real-time chat, we empower pet owners to travel without worry and caretakers to do what they love most.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ padding: '16px', backgroundColor: 'var(--background)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>5,000+</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Happy Pets Cared For</div>
                </div>
                <div style={{ padding: '16px', backgroundColor: 'var(--background)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-dark)' }}>99.8%</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>5-Star Caretaker Reviews</div>
                </div>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=800"
                alt="Happy pets"
                style={{ width: '100%', borderRadius: '24px', boxShadow: 'var(--shadow-lg)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--background)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 50px auto' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)' }}>
              Our 4 Pillars of Excellence
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '8px' }}>
              Every feature of TrustyTails is anchored in safety, convenience, and genuine animal care.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px'
            }}
          >
            {[
              {
                icon: <ShieldCheck size={32} color="var(--primary)" />,
                title: 'Uncompromised Safety',
                desc: 'Rigorous caretaker verification, identity verification, and conflict-free booking architecture.'
              },
              {
                icon: <Heart size={32} color="var(--accent)" />,
                title: 'Loving, Personalized Care',
                desc: 'Detailed pet profiles ensure custom medication schedules, feeding routines, and play habits are honored.'
              },
              {
                icon: <Users size={32} color="var(--secondary)" />,
                title: 'Empowering Caretakers',
                desc: 'Caretakers set their own schedules, define rates, and build a flourishing community reputation.'
              },
              {
                icon: <Award size={32} color="var(--primary)" />,
                title: 'Real-Time Transparency',
                desc: 'Direct WebSocket messaging, status updates, photo updates, and verified owner reviews.'
              }
            ].map((pillar, i) => (
              <div
                key={i}
                className="card"
                style={{
                  padding: '28px',
                  borderRadius: 'var(--radius-lg)'
                }}
              >
                <div style={{ marginBottom: '16px' }}>{pillar.icon}</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '8px' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--secondary)', color: '#FFFFFF', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '640px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '14px' }}>
            Ready to Experience Better Pet Care?
          </h2>
          <p style={{ color: '#D4C8C0', fontSize: '1rem', lineHeight: '1.6', marginBottom: '28px' }}>
            Join thousands of pet parents and certified sitters across the nation.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started for Free
            </Link>
            <Link to="/find-caretakers" className="btn btn-outline btn-lg" style={{ color: '#FFFFFF', borderColor: '#FFFFFF' }}>
              Explore Sitters
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
