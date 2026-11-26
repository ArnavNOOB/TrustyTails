import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, MapPin, Star, ShieldCheck, RefreshCw } from 'lucide-react';
import CaretakerCard from '../components/CaretakerCard';
import BookingModal from '../components/BookingModal';
import api from '../services/api';

const FindCaretakers = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [serviceType, setServiceType] = useState(searchParams.get('serviceType') || 'all');
  const [petType, setPetType] = useState(searchParams.get('petType') || 'all');
  const [availability, setAvailability] = useState('all');
  const [minRating, setMinRating] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('highest_rated');

  const [caretakers, setCaretakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCaretakerForBooking, setSelectedCaretakerForBooking] = useState(null);

  const fetchCaretakers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (location) params.append('location', location);
      if (serviceType && serviceType !== 'all') params.append('serviceType', serviceType);
      if (petType && petType !== 'all') params.append('petType', petType);
      if (availability && availability !== 'all') params.append('availability', availability);
      if (minRating) params.append('minRating', minRating);
      if (maxPrice) params.append('maxPrice', maxPrice);
      if (sort) params.append('sort', sort);

      const res = await api.get(`/caretakers?${params.toString()}`);
      if (res.data.success) {
        setCaretakers(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching caretakers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaretakers();
  }, [sort, serviceType, petType, availability, minRating]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCaretakers();
  };

  const handleResetFilters = () => {
    setLocation('');
    setServiceType('all');
    setPetType('all');
    setAvailability('all');
    setMinRating('');
    setMaxPrice('');
    setSort('highest_rated');
    setSearchParams({});
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: '60px' }}>
        {/* Header */}
        <div style={{ margin: '30px 0 24px 0' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)' }}>
            Find Loving Pet Caretakers
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '6px' }}>
            Browse verified sitters, compare rates, read verified reviews, and book safe care.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div
          className="card"
          style={{
            padding: '24px',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '32px'
          }}
        >
          {/* Top Search Line */}
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
              <MapPin size={18} color="var(--primary)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
              <input
                type="text"
                className="form-input"
                placeholder="Search city, neighborhood, or caretaker name..."
                style={{ paddingLeft: '40px' }}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '11px 24px' }}>
              <Search size={18} /> Search
            </button>

            <button
              type="button"
              onClick={handleResetFilters}
              className="btn btn-outline"
              style={{ padding: '11px 18px', color: 'var(--text-muted)' }}
              title="Reset Filters"
            >
              <RefreshCw size={16} /> Reset
            </button>
          </form>

          {/* Filter options row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '14px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-color)'
            }}
          >
            {/* Service Type */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Service Type</label>
              <select
                className="form-select"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                <option value="all">All Services</option>
                <option value="Pet Sitting">Pet Sitting</option>
                <option value="Dog Walking">Dog Walking</option>
                <option value="Overnight Pet Care">Overnight Care</option>
                <option value="Day Care">Day Care</option>
                <option value="Special Needs Pet Care">Special Needs</option>
              </select>
            </div>

            {/* Pet Type */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Pet Type</label>
              <select
                className="form-select"
                value={petType}
                onChange={(e) => setPetType(e.target.value)}
              >
                <option value="all">All Animals</option>
                <option value="Dog">Dogs</option>
                <option value="Cat">Cats</option>
                <option value="Other">Other Pets</option>
              </select>
            </div>

            {/* Max Daily Price */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Max Daily Rate</label>
              <select
                className="form-select"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  fetchCaretakers();
                }}
              >
                <option value="">Any Price</option>
                <option value="50">Up to $50/day</option>
                <option value="70">Up to $70/day</option>
                <option value="90">Up to $90/day</option>
                <option value="120">Up to $120/day</option>
              </select>
            </div>

            {/* Min Rating */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Min Rating</label>
              <select
                className="form-select"
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
              >
                <option value="">Any Rating</option>
                <option value="4.8">4.8+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
              </select>
            </div>

            {/* Sort by */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Sort By</label>
              <select
                className="form-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="highest_rated">Highest Rated</option>
                <option value="lowest_price">Lowest Price</option>
                <option value="highest_price">Highest Price</option>
                <option value="most_experienced">Most Experienced</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--secondary)' }}>
            {loading ? 'Finding available caretakers...' : `Available Caretakers (${caretakers.length})`}
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            Loading trusted caretakers...
          </div>
        ) : caretakers.length === 0 ? (
          <div
            className="card"
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <ShieldCheck size={48} color="var(--primary)" style={{ margin: '0 auto 16px auto', opacity: 0.8 }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--secondary)' }}>
              No Caretakers Matched Your Search
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '6px', maxWidth: '440px', margin: '6px auto 20px auto' }}>
              Try loosening your filters, changing location, or resetting filters to see all available pet sitters.
            </p>
            <button onClick={handleResetFilters} className="btn btn-primary">
              View All Caretakers
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
              gap: '26px'
            }}
          >
            {caretakers.map((caretaker) => (
              <CaretakerCard
                key={caretaker._id}
                caretaker={caretaker}
                onBookClick={(c) => setSelectedCaretakerForBooking(c)}
              />
            ))}
          </div>
        )}

        {/* Booking Modal */}
        {selectedCaretakerForBooking && (
          <BookingModal
            isOpen={!!selectedCaretakerForBooking}
            caretaker={selectedCaretakerForBooking}
            onClose={() => setSelectedCaretakerForBooking(null)}
          />
        )}
      </div>
    </div>
  );
};

export default FindCaretakers;
