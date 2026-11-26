import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, User, LogOut, MessageSquare, Calendar, PawPrint } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import NotificationDropdown from './NotificationDropdown';

const Navbar = () => {
  const { user, isAuthenticated, logout, getDashboardPath } = useAuth();
  const { unreadChatAlert } = useSocket();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const navLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? 700 : 500,
    color: isActive ? 'var(--primary)' : 'var(--text-main)',
    fontSize: '0.95rem',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'color 0.2s ease',
    textDecoration: 'none'
  });

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '80px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid var(--border-color)',
        zIndex: 900,
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%'
        }}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none'
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--primary)',
              color: '#FFFFFF',
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(242, 140, 69, 0.35)'
            }}
          >
            <PawPrint size={24} />
          </div>
          <div>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: '1.4rem',
                color: 'var(--secondary)',
                letterSpacing: '-0.5px'
              }}
            >
              Trusty<span style={{ color: 'var(--primary)' }}>Tails</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px'
          }}
          className="desktop-nav"
        >
          {/* Public / Common links */}
          <NavLink to="/" style={navLinkStyle}>
            Home
          </NavLink>

          {!isAuthenticated && (
            <>
              <NavLink to="/find-caretakers" style={navLinkStyle}>
                Find Caretakers
              </NavLink>
              <NavLink to="/how-it-works" style={navLinkStyle}>
                How It Works
              </NavLink>
              <NavLink to="/about" style={navLinkStyle}>
                About
              </NavLink>
            </>
          )}

          {/* Logged in as Pet Owner */}
          {isAuthenticated && user?.role === 'owner' && (
            <>
              <NavLink to="/owner-dashboard" style={navLinkStyle}>
                Dashboard
              </NavLink>
              <NavLink to="/find-caretakers" style={navLinkStyle}>
                Find Caretakers
              </NavLink>
              <NavLink to="/my-pets" style={navLinkStyle}>
                My Pets
              </NavLink>
              <NavLink to="/bookings" style={navLinkStyle}>
                My Bookings
              </NavLink>
            </>
          )}

          {/* Logged in as Pet Caretaker */}
          {isAuthenticated && user?.role === 'caretaker' && (
            <>
              <NavLink to="/caretaker-dashboard" style={navLinkStyle}>
                Dashboard
              </NavLink>
              <NavLink to="/my-services" style={navLinkStyle}>
                My Services
              </NavLink>
              <NavLink to="/caretaker-requests" style={navLinkStyle}>
                Booking Requests
              </NavLink>
              <NavLink to="/bookings" style={navLinkStyle}>
                My Bookings
              </NavLink>
            </>
          )}

          {/* Messages link with unread badge */}
          {isAuthenticated && (
            <NavLink to="/messages" style={navLinkStyle}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <MessageSquare size={18} />
                {unreadChatAlert > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '-6px',
                      right: '-8px',
                      backgroundColor: 'var(--danger)',
                      color: '#FFF',
                      fontSize: '0.65rem',
                      borderRadius: '50%',
                      width: '14px',
                      height: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {unreadChatAlert}
                  </span>
                )}
              </div>
              Messages
            </NavLink>
          )}
        </nav>

        {/* Right CTA / User controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {isAuthenticated ? (
            <>
              <NotificationDropdown />

              <Link
                to="/profile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--background)'
                }}
              >
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                ) : (
                  <User size={18} color="var(--primary)" />
                )}
                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                  {user?.name?.split(' ')[0]}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                style={{
                  padding: '8px',
                  color: 'var(--text-muted)',
                  borderRadius: '50%'
                }}
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </>
          )}

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              padding: '8px',
              color: 'var(--text-main)'
            }}
            className="mobile-toggle"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            right: 0,
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid var(--border-color)',
            padding: '20px 24px',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
          className="fade-in"
        >
          <NavLink to="/" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
            Home
          </NavLink>
          {!isAuthenticated ? (
            <>
              <NavLink to="/find-caretakers" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                Find Caretakers
              </NavLink>
              <NavLink to="/how-it-works" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                How It Works
              </NavLink>
              <NavLink to="/about" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                About
              </NavLink>
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn btn-outline" style={{ flex: 1 }}>
                  Login
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary" style={{ flex: 1 }}>
                  Get Started
                </Link>
              </div>
            </>
          ) : (
            <>
              {user?.role === 'owner' ? (
                <>
                  <NavLink to="/owner-dashboard" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    Dashboard
                  </NavLink>
                  <NavLink to="/find-caretakers" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    Find Caretakers
                  </NavLink>
                  <NavLink to="/my-pets" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    My Pets
                  </NavLink>
                  <NavLink to="/bookings" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    My Bookings
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/caretaker-dashboard" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    Dashboard
                  </NavLink>
                  <NavLink to="/my-services" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    My Services
                  </NavLink>
                  <NavLink to="/caretaker-requests" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    Booking Requests
                  </NavLink>
                  <NavLink to="/bookings" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                    My Bookings
                  </NavLink>
                </>
              )}
              <NavLink to="/messages" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                Messages
              </NavLink>
              <NavLink to="/profile" onClick={() => setMobileMenuOpen(false)} style={navLinkStyle}>
                My Profile
              </NavLink>
              <button onClick={handleLogout} className="btn btn-danger" style={{ width: '100%', marginTop: '10px' }}>
                Logout
              </button>
            </>
          )}
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 860px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
