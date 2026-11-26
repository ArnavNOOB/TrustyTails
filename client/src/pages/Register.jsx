import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PawPrint, AlertCircle, CheckCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [searchParams] = useSearchParams();
  const { register, getDashboardPath } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState(searchParams.get('role') === 'caretaker' ? 'caretaker' : 'owner');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Caretaker specific fields
  const [city, setCity] = useState('');
  const [experience, setExperience] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [selectedServices, setSelectedServices] = useState(['Pet Sitting', 'Dog Walking']);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (searchParams.get('role') === 'caretaker') {
      setRole('caretaker');
    }
  }, [searchParams]);

  const toggleService = (srv) => {
    if (selectedServices.includes(srv)) {
      setSelectedServices(selectedServices.filter((s) => s !== srv));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name,
        email,
        phone,
        password,
        role,
        ...(role === 'caretaker' && {
          city,
          location: city,
          experience,
          introduction,
          servicesOffered: selectedServices
        })
      };

      const user = await register(payload);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const availableServices = [
    'Pet Sitting',
    'Day Care',
    'Overnight Pet Care',
    'Dog Walking',
    'Feeding and Basic Care',
    'Special Needs Pet Care'
  ];

  return (
    <div style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div
        className="card fade-in"
        style={{
          width: '100%',
          maxWidth: role === 'caretaker' ? '640px' : '480px',
          padding: '36px',
          borderRadius: 'var(--radius-lg)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            style={{
              backgroundColor: 'var(--primary)',
              color: '#FFFFFF',
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px auto'
            }}
          >
            <PawPrint size={26} />
          </div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--secondary)' }}>
            Join TrustyTails
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Choose your role and create your free account
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            backgroundColor: 'var(--secondary-light)',
            padding: '4px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '24px'
          }}
        >
          <button
            type="button"
            onClick={() => setRole('owner')}
            style={{
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 700,
              fontSize: '0.9rem',
              backgroundColor: role === 'owner' ? '#FFFFFF' : 'transparent',
              color: role === 'owner' ? 'var(--primary)' : 'var(--text-muted)',
              boxShadow: role === 'owner' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            I am a Pet Owner
          </button>
          <button
            type="button"
            onClick={() => setRole('caretaker')}
            style={{
              padding: '10px',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 700,
              fontSize: '0.9rem',
              backgroundColor: role === 'caretaker' ? '#FFFFFF' : 'transparent',
              color: role === 'caretaker' ? 'var(--primary)' : 'var(--text-muted)',
              boxShadow: role === 'caretaker' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            I am a Pet Caretaker
          </button>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: 'var(--danger-light)',
              color: 'var(--danger)',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.88rem'
            }}
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: role === 'caretaker' ? '1fr 1fr' : '1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="jane@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-input"
                placeholder="+1 (555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {role === 'caretaker' && (
              <div className="form-group">
                <label className="form-label">City / Location</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Brooklyn, NY"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
            )}
          </div>

          {/* Caretaker Specific Details */}
          {role === 'caretaker' && (
            <>
              <div className="form-group">
                <label className="form-label">Experience</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 4 years of experience, veterinary assistant"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Short Introduction / Bio</label>
                <textarea
                  className="form-textarea"
                  rows="3"
                  placeholder="Introduce yourself to pet parents, your setup, fenced yard, love for animals..."
                  value={introduction}
                  onChange={(e) => setIntroduction(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Services Offered (Select all that apply):</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px', marginTop: '6px' }}>
                  {availableServices.map((srv) => {
                    const checked = selectedServices.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => toggleService(srv)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${checked ? 'var(--primary)' : 'var(--border-color)'}`,
                          backgroundColor: checked ? 'var(--primary-light)' : '#FFFFFF',
                          color: checked ? 'var(--primary)' : 'var(--text-main)',
                          fontWeight: checked ? 700 : 500,
                          fontSize: '0.85rem',
                          textAlign: 'left',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <span style={{ fontSize: '1rem' }}>{checked ? '✓' : '+'}</span>
                        {srv}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', marginTop: '12px' }}
          >
            {loading ? 'Creating Account...' : `Register as ${role === 'owner' ? 'Pet Owner' : 'Pet Caretaker'}`}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 700 }}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
