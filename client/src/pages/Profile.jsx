import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, ShieldCheck, Check, AlertCircle, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [city, setCity] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [experience, setExperience] = useState('');
  const [hourlyRate, setHourlyRate] = useState(25);
  const [dailyRate, setDailyRate] = useState(65);
  const [availabilityStatus, setAvailabilityStatus] = useState('Available');
  const [acceptedPetTypes, setAcceptedPetTypes] = useState(['Dog', 'Cat']);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setLocation(user.location || '');
      setCity(user.city || '');
      setProfileImage(user.profileImage || '');
      setIntroduction(user.introduction || '');
      setExperience(user.experience || '');
      setHourlyRate(user.hourlyRate || 25);
      setDailyRate(user.dailyRate || 65);
      setAvailabilityStatus(user.availabilityStatus || 'Available');
      setAcceptedPetTypes(user.acceptedPetTypes || ['Dog', 'Cat']);
    }
  }, [user]);

  const togglePetType = (type) => {
    if (acceptedPetTypes.includes(type)) {
      setAcceptedPetTypes(acceptedPetTypes.filter((t) => t !== type));
    } else {
      setAcceptedPetTypes([...acceptedPetTypes, type]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const payload = {
        name,
        phone,
        location,
        city: city || location,
        profileImage,
        ...(user.role === 'caretaker' && {
          introduction,
          experience,
          hourlyRate: Number(hourlyRate),
          dailyRate: Number(dailyRate),
          availabilityStatus,
          acceptedPetTypes
        })
      };

      const res = await api.put('/caretakers/profile', payload);
      if (res.data.success) {
        updateUser(res.data.data);
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: '780px', paddingBottom: '60px' }}>
        <div style={{ margin: '30px 0 24px 0' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>
            My Profile Settings
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
            Manage your personal information, rates, and contact preferences.
          </p>
        </div>

        {message && (
          <div
            style={{
              backgroundColor: 'var(--success-light)',
              color: 'var(--success)',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.9rem'
            }}
          >
            <Check size={18} />
            <span>{message}</span>
          </div>
        )}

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
              gap: '8px',
              fontSize: '0.9rem'
            }}
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <div className="card" style={{ padding: '32px', borderRadius: 'var(--radius-lg)' }}>
          {/* Avatar Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '28px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
            <img
              src={profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
              alt={name}
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary-light)' }}
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  {name}
                </h2>
                <span className="badge badge-accepted" style={{ textTransform: 'capitalize' }}>
                  {user?.role === 'caretaker' ? 'Pet Caretaker' : 'Pet Owner'}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                {user?.email} &bull; Member of TrustyTails
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* General Info */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">City / Region</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. New York, NY"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Profile Image URL</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://..."
                  value={profileImage}
                  onChange={(e) => setProfileImage(e.target.value)}
                />
              </div>
            </div>

            {/* Caretaker fields */}
            {user?.role === 'caretaker' && (
              <div style={{ marginTop: '16px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '16px' }}>
                  Caretaker Credentials & Availability
                </h3>

                <div className="form-group">
                  <label className="form-label">About Me & Pet-Sitting Experience</label>
                  <textarea
                    className="form-textarea"
                    rows="3"
                    value={introduction}
                    onChange={(e) => setIntroduction(e.target.value)}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Years of Experience</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. 5+ years"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Availability Status</label>
                    <select
                      className="form-select"
                      value={availabilityStatus}
                      onChange={(e) => setAvailabilityStatus(e.target.value)}
                    >
                      <option value="Available">Available for Bookings</option>
                      <option value="Busy">Busy / Limited Spots</option>
                      <option value="Away">Away / On Vacation</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Base Walking / Hourly Rate ($)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Base Sitting / Daily Rate ($)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={dailyRate}
                      onChange={(e) => setDailyRate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Accepted Pet Types:</label>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                    {['Dog', 'Cat', 'Other'].map((type) => {
                      const checked = acceptedPetTypes.includes(type);
                      return (
                        <button
                          type="button"
                          key={type}
                          onClick={() => togglePetType(type)}
                          style={{
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-sm)',
                            border: `1.5px solid ${checked ? 'var(--primary)' : 'var(--border-color)'}`,
                            backgroundColor: checked ? 'var(--primary-light)' : '#FFFFFF',
                            color: checked ? 'var(--primary)' : 'var(--text-main)',
                            fontWeight: checked ? 700 : 500,
                            fontSize: '0.85rem'
                          }}
                        >
                          {checked ? '✓ ' : '+ '}
                          {type}s
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px', marginTop: '20px' }}
            >
              {loading ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
