import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, DollarSign, Clock, Check, X, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const CaretakerServices = () => {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  // Form states
  const [title, setTitle] = useState('Pet Sitting');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [pricingUnit, setPricingUnit] = useState('per day');
  const [supportedPetTypes, setSupportedPetTypes] = useState(['Dog', 'Cat']);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const availableTitles = [
    'Pet Sitting',
    'Day Care',
    'Overnight Pet Care',
    'Dog Walking',
    'Feeding and Basic Care',
    'Special Needs Pet Care'
  ];

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/services?caretakerId=${user._id}`);
      if (res.data.success) {
        setServices(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) fetchServices();
  }, [user?._id]);

  const openAddModal = () => {
    setEditingService(null);
    setTitle('Pet Sitting');
    setDescription('');
    setPrice(65);
    setPricingUnit('per day');
    setSupportedPetTypes(['Dog', 'Cat']);
    setError('');
    setModalOpen(true);
  };

  const openEditModal = (service) => {
    setEditingService(service);
    setTitle(service.title);
    setDescription(service.description || '');
    setPrice(service.price);
    setPricingUnit(service.pricingUnit);
    setSupportedPetTypes(service.supportedPetTypes || ['Dog', 'Cat']);
    setError('');
    setModalOpen(true);
  };

  const togglePetType = (type) => {
    if (supportedPetTypes.includes(type)) {
      setSupportedPetTypes(supportedPetTypes.filter((t) => t !== type));
    } else {
      setSupportedPetTypes([...supportedPetTypes, type]);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this service?')) return;
    try {
      await api.delete(`/services/${id}`);
      setServices(services.filter((s) => s._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to remove service');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!price || isNaN(price) || Number(price) <= 0) {
      setError('Please provide a valid positive price');
      return;
    }

    if (supportedPetTypes.length === 0) {
      setError('Please select at least one supported pet type');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        title,
        description: description.trim(),
        price: Number(price),
        pricingUnit,
        supportedPetTypes
      };

      if (editingService) {
        const res = await api.put(`/services/${editingService._id}`, payload);
        if (res.data.success) {
          setServices(services.map((s) => (s._id === editingService._id ? res.data.data : s)));
          setModalOpen(false);
        }
      } else {
        const res = await api.post('/services', payload);
        if (res.data.success) {
          setServices([...services, res.data.data]);
          setModalOpen(false);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save service');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingBottom: '60px' }}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '30px 0 28px 0',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--secondary)' }}>
              Manage My Pet-Care Services
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
              Set your pricing, services, and accepted pets. These are visible to pet owners.
            </p>
          </div>

          <button onClick={openAddModal} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} />
            <span>Add Service</span>
          </button>
        </div>

        {/* Services List */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            Loading your services...
          </div>
        ) : services.length === 0 ? (
          <div
            className="card"
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <Clock size={48} color="var(--primary)" style={{ margin: '0 auto 16px auto', opacity: 0.8 }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--secondary)' }}>
              No Services Listed Yet
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '400px', margin: '6px auto 20px auto' }}>
              Add pet sitting, walking, or daycare services to attract bookings from pet parents.
            </p>
            <button onClick={openAddModal} className="btn btn-primary">
              <Plus size={16} /> Add Your First Service
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '24px'
            }}
          >
            {services.map((srv) => (
              <div
                key={srv._id}
                className="card"
                style={{
                  padding: '24px',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>
                      {srv.title}
                    </h3>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        onClick={() => openEditModal(srv)}
                        style={{ padding: '6px', color: 'var(--text-muted)' }}
                        title="Edit Service"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(srv._id)}
                        style={{ padding: '6px', color: 'var(--danger)' }}
                        title="Delete Service"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '16px' }}>
                    {srv.description || 'Professional pet service tailored to your pets needs.'}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                    {srv.supportedPetTypes?.map((type, i) => (
                      <span key={i} className="badge badge-accepted" style={{ textTransform: 'capitalize' }}>
                        {type}s
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline'
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Your Rate</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>
                    ${srv.price}{' '}
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                      /{srv.pricingUnit.replace('per ', '')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Service Modal */}
        {modalOpen && (
          <div className="modal-overlay" onClick={() => setModalOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  {editingService ? 'Edit Service' : 'Add New Service'}
                </h2>
                <button onClick={() => setModalOpen(false)} style={{ padding: '6px', color: 'var(--text-muted)' }}>
                  <X size={20} />
                </button>
              </div>

              {error && (
                <div
                  style={{
                    backgroundColor: 'var(--danger-light)',
                    color: 'var(--danger)',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.85rem'
                  }}
                >
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Service Title</label>
                  <select
                    className="form-select"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  >
                    {availableTitles.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-textarea"
                    rows="3"
                    placeholder="Describe what is included: feedings, walking length, play, photo updates..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div className="form-group">
                    <label className="form-label">Price ($) *</label>
                    <input
                      type="number"
                      step="1"
                      min="1"
                      className="form-input"
                      placeholder="e.g. 65"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Pricing Unit</label>
                    <select
                      className="form-select"
                      value={pricingUnit}
                      onChange={(e) => setPricingUnit(e.target.value)}
                    >
                      <option value="per day">Per Day</option>
                      <option value="per hour">Per Hour</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Accepted Pet Types:</label>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                    {['Dog', 'Cat', 'Other'].map((type) => {
                      const checked = supportedPetTypes.includes(type);
                      return (
                        <button
                          type="button"
                          key={type}
                          onClick={() => togglePetType(type)}
                          style={{
                            padding: '8px 14px',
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

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '12px', marginTop: '10px' }}
                >
                  {submitting ? 'Saving...' : editingService ? 'Update Service' : 'Add Service'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CaretakerServices;
