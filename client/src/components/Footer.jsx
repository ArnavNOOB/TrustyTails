import React from 'react';
import { Link } from 'react-router-dom';
import { PawPrint, Heart, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--secondary)',
        color: '#FFFFFF',
        paddingTop: '60px',
        paddingBottom: '30px',
        marginTop: 'auto'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            marginBottom: '40px'
          }}
        >
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div
                style={{
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <PawPrint size={22} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.5px' }}>
                Trusty<span style={{ color: 'var(--primary)' }}>Tails</span>
              </span>
            </div>
            <p style={{ color: '#D4C8C0', fontSize: '0.9rem', marginBottom: '16px', lineHeight: '1.6' }}>
              "Your Pets Deserve Care, Even When You're Away."
            </p>
            <p style={{ color: '#B3A49B', fontSize: '0.85rem' }}>
              The modern two-sided pet-care marketplace connecting loving pet owners with verified, passionate caretakers.
            </p>
          </div>

          {/* For Pet Owners */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '18px', color: 'var(--primary)' }}>
              For Pet Owners
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <li>
                <Link to="/find-caretakers" style={{ color: '#D4C8C0' }}>Find Caretakers</Link>
              </li>
              <li>
                <Link to="/how-it-works" style={{ color: '#D4C8C0' }}>How It Works</Link>
              </li>
              <li>
                <Link to="/register" style={{ color: '#D4C8C0' }}>Create Owner Account</Link>
              </li>
              <li>
                <Link to="/my-pets" style={{ color: '#D4C8C0' }}>Manage Pet Profiles</Link>
              </li>
            </ul>
          </div>

          {/* For Caretakers */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '18px', color: 'var(--primary)' }}>
              For Caretakers
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <li>
                <Link to="/register" style={{ color: '#D4C8C0' }}>Become a Pet Sitter</Link>
              </li>
              <li>
                <Link to="/about" style={{ color: '#D4C8C0' }}>Safety & Guidelines</Link>
              </li>
              <li>
                <Link to="/my-services" style={{ color: '#D4C8C0' }}>Manage Services</Link>
              </li>
              <li>
                <Link to="/caretaker-dashboard" style={{ color: '#D4C8C0' }}>Caretaker Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Trust */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '18px', color: 'var(--primary)' }}>
              Trust & Support
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem', color: '#D4C8C0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={18} color="var(--accent)" />
                <span>Verified Profiles & Real-time Chat</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={18} color="var(--primary)" />
                <span>support@trustytails.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={18} color="var(--primary)" />
                <span>+1 (800) 555-TAILS</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={18} color="var(--primary)" />
                <span>New York, NY 10001</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem',
            color: '#A0938A'
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} TrustyTails Inc. All rights reserved. Built with love for pets everywhere.
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
            <Link to="/about" style={{ color: '#A0938A' }}>Privacy Policy</Link>
            <Link to="/about" style={{ color: '#A0938A' }}>Terms of Service</Link>
            <Link to="/about" style={{ color: '#A0938A' }}>Trust & Safety</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
