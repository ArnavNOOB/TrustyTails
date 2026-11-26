import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { X, Calendar, DollarSign, AlertCircle, CheckCircle2, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const BookingModal = ({ isOpen, onClose, caretaker, preselectedServiceId }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [pets, setPets] = useState([]);
  const [services, setServices] = useState([]);
  const [selectedPet, setSelectedPet] = useState('');
  const [selectedService, setSelectedService] = useState(preselectedServiceId || '');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('09:00 AM');
  const [endTime, setEndTime] = useState('06:00 PM');
  const [instructions, setInstructions] = useState('');
  const [specialCare, setSpecialCare] = useState('');
  const [loadingPets, setLoadingPets] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Set default dates (today + 1 to today + 3)
  useEffect(() => {
    const today = new Date();
    const tmr = new Date(today);
    tmr.setDate(tmr.getDate() + 1);
    const inThreeDays = new Date(today);
    inThreeDays.setDate(inThreeDays.getDate() + 3);

    setStartDate(tmr.toISOString().split('T')[0]);
    setEndDate(inThreeDays.toISOString().split('T')[0]);
  }, []);

  // Fetch owner's pets
  useEffect(() => {
    if (isOpen && isAuthenticated && user?.role === 'owner') {
      const fetchPets = async () => {
        try {
          const res = await api.get('/pets/my-pets');
          if (res.data.success) {
            setPets(res.data.data);
            if (res.data.data.length > 0) {
              setSelectedPet(res.data.data[0]._id);
            }
          }
        } catch (err) {
          console.error('Failed to load pets:', err);
        } finally {
          setLoadingPets(false);
        }
      };
      fetchPets();
    }
  }, [isOpen, isAuthenticated, user]);

  // Load caretaker services
  useEffect(() => {
    if (caretaker) {
      if (caretaker.services && caretaker.services.length > 0) {
        setServices(caretaker.services);
        if (!selectedService || !caretaker.services.some(s => s._id === selectedService)) {
          setSelectedService(caretaker.services[0]._id);
        }
      } else {
        // Fetch services for caretaker
        api.get(`/services?caretakerId=${caretaker._id}`).then(res => {
          if (res.data.success && res.data.data.length > 0) {
            setServices(res.data.data);
            setSelectedService(res.data.data[0]._id);
          }
        }).catch(console.error);
      }
    }
  }, [caretaker, preselectedServiceId]);

  if (!isOpen || !caretaker) return null;

  // Calculate duration and estimated cost
  const calculateCost = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end < start) return 0;

    const diffDays = Math.max(1, Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)));
    const currentService = services.find(s => s._id === selectedService);

    if (!currentService) return (caretaker.dailyRate || 65) * diffDays;

    if (currentService.pricingUnit === 'per hour') {
      return currentService.price * 2 * diffDays;
    }
    return currentService.price * diffDays;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (user?.role !== 'owner') {
      setError('Only Pet Owners can submit booking requests.');
      return;
    }

    if (!selectedPet) {
      setError('Please select or add a pet first.');
      return;
    }

    if (!selectedService) {
      setError('Please select a service.');
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      setError('End date cannot be earlier than start date.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await api.post('/bookings', {
        caretakerId: caretaker._id,
        petId: selectedPet,
        serviceId: selectedService,
        startDate,
        endDate,
        startTime,
        endTime,
        instructions,
        specialCareRequirements: specialCare
      });

      if (res.data.success) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
          navigate('/bookings');
        }, 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit booking request. Please check dates.');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedServiceObj = services.find(s => s._id === selectedService);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)' }}>
              Book with {caretaker.name}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {caretaker.location || caretaker.city} &bull; Rating {caretaker.averageRating || '5.0'} ★
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ padding: '6px', borderRadius: '50%', color: 'var(--text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: 'var(--danger-light)',
              color: 'var(--danger)',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.9rem'
            }}
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {success ? (
          <div style={{ textAlign: 'center', padding: '30px 10px' }}>
            <CheckCircle2 size={54} color="var(--success)" style={{ margin: '0 auto 16px auto' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--success)' }}>
              Booking Request Sent!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              {caretaker.name} has been notified. Redirecting to your bookings...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Select Pet */}
            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Select Your Pet:</span>
                <Link to="/my-pets" style={{ color: 'var(--primary)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                  <Plus size={12} /> Add New Pet
                </Link>
              </label>
              {pets.length === 0 && !loadingPets ? (
                <div style={{ padding: '12px', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    You have not registered any pets yet.
                  </p>
                  <Link to="/my-pets" className="btn btn-outline btn-sm">
                    Add a Pet Profile First
                  </Link>
                </div>
              ) : (
                <select
                  className="form-select"
                  value={selectedPet}
                  onChange={(e) => setSelectedPet(e.target.value)}
                  required
                >
                  {pets.map(p => (
                    <option key={p._id} value={p._id}>
                      {p.name} ({p.breed || p.type} - {p.age} yrs)
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Select Service */}
            <div className="form-group">
              <label className="form-label">Select Service:</label>
              <select
                className="form-select"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                required
              >
                {services.map(s => (
                  <option key={s._id} value={s._id}>
                    {s.title} (${s.price} {s.pricingUnit})
                  </option>
                ))}
              </select>
              {selectedServiceObj && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {selectedServiceObj.description}
                </p>
              )}
            </div>

            {/* Dates */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Start Date:</label>
                <input
                  type="date"
                  className="form-input"
                  value={startDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">End Date:</label>
                <input
                  type="date"
                  className="form-input"
                  value={endDate}
                  min={startDate || new Date().toISOString().split('T')[0]}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Times */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Start Time:</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 09:00 AM"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">End Time:</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 06:00 PM"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </div>

            {/* Instructions */}
            <div className="form-group">
              <label className="form-label">Care Instructions & Notes:</label>
              <textarea
                className="form-textarea"
                rows="2"
                placeholder="Walking routines, favorite toys, feeding schedule, behavior notes..."
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
              />
            </div>

            {/* Special Care */}
            <div className="form-group">
              <label className="form-label">Special Requirements / Medical:</label>
              <input
                type="text"
                className="form-input"
                placeholder="Allergies, medication times, thunder anxiety..."
                value={specialCare}
                onChange={(e) => setSpecialCare(e.target.value)}
              />
            </div>

            {/* Total Cost Breakdown */}
            <div
              style={{
                backgroundColor: 'var(--background)',
                border: '1.5px dashed var(--primary)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                marginBottom: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block' }}>
                  Estimated Total Booking Amount:
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Rate protected &bull; Confirmed upon caretaker acceptance
                </span>
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>
                ${calculateCost()}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || pets.length === 0}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px' }}
            >
              {submitting ? 'Submitting Request...' : 'Send Booking Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
