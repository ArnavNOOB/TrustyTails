import React, { useState, useEffect } from 'react';
import {
  Plus, Edit2, Trash2, PawPrint, Heart, ShieldAlert,
  Info, Check, X, AlertCircle, FileText
} from 'lucide-react';
import api from '../services/api';

const MyPets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [type, setType] = useState('Dog');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [weight, setWeight] = useState('');
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [medicalInformation, setMedicalInformation] = useState('');
  const [vaccinationDetails, setVaccinationDetails] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchPets = async () => {
    setLoading(true);
    try {
      const res = await api.get('/pets/my-pets');
      if (res.data.success) {
        setPets(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load pets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  const openAddModal = () => {
    setEditingPet(null);
    setName('');
    setType('Dog');
    setBreed('');
    setAge('');
    setGender('Male');
    setWeight('');
    setSpecialRequirements('');
    setMedicalInformation('');
    setVaccinationDetails('');
    setImage('https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600');
    setError('');
    setModalOpen(true);
  };

  const openEditModal = (pet) => {
    setEditingPet(pet);
    setName(pet.name);
    setType(pet.type);
    setBreed(pet.breed || '');
    setAge(pet.age);
    setGender(pet.gender || 'Male');
    setWeight(pet.weight || '');
    setSpecialRequirements(pet.specialRequirements || '');
    setMedicalInformation(pet.medicalInformation || '');
    setVaccinationDetails(pet.vaccinationDetails || '');
    setImage(pet.image || '');
    setError('');
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this pet profile?')) return;
    try {
      await api.delete(`/pets/${id}`);
      setPets(pets.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete pet');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Pet name is required');
      return;
    }

    if (!age || isNaN(age)) {
      setError('Please provide a valid age');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        type,
        breed: breed.trim(),
        age: Number(age),
        gender,
        weight: weight.trim(),
        specialRequirements: specialRequirements.trim(),
        medicalInformation: medicalInformation.trim(),
        vaccinationDetails: vaccinationDetails.trim(),
        image: image.trim() || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600'
      };

      if (editingPet) {
        const res = await api.put(`/pets/${editingPet._id}`, payload);
        if (res.data.success) {
          setPets(pets.map((p) => (p._id === editingPet._id ? res.data.data : p)));
          setModalOpen(false);
        }
      } else {
        const res = await api.post('/pets', payload);
        if (res.data.success) {
          setPets([res.data.data, ...pets]);
          setModalOpen(false);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save pet profile');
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
              My Pets 🐶 🐱
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
              Keep your furry family member profiles up to date for your caretakers.
            </p>
          </div>

          <button onClick={openAddModal} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} />
            <span>Add New Pet</span>
          </button>
        </div>

        {/* Pet Cards Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            Loading your pet profiles...
          </div>
        ) : pets.length === 0 ? (
          <div
            className="card"
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            <PawPrint size={56} color="var(--primary)" style={{ margin: '0 auto 16px auto', opacity: 0.8 }} />
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--secondary)' }}>
              No Pets Registered Yet
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '6px', maxWidth: '420px', margin: '6px auto 20px auto' }}>
              Add your dog, cat, or other companions with their routines, feeding preferences, and veterinary notes.
            </p>
            <button onClick={openAddModal} className="btn btn-primary">
              <Plus size={16} /> Add Your First Pet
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
            {pets.map((pet) => (
              <div
                key={pet._id}
                className="card"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ position: 'relative', height: '200px', backgroundColor: '#EFE6DC' }}>
                  <img
                    src={pet.image || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600'}
                    alt={pet.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => openEditModal(pet)}
                      style={{
                        backgroundColor: '#FFFFFF',
                        padding: '6px',
                        borderRadius: '50%',
                        boxShadow: 'var(--shadow-sm)',
                        color: 'var(--secondary)'
                      }}
                      title="Edit Pet"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(pet._id)}
                      style={{
                        backgroundColor: '#FFFFFF',
                        padding: '6px',
                        borderRadius: '50%',
                        boxShadow: 'var(--shadow-sm)',
                        color: 'var(--danger)'
                      }}
                      title="Delete Pet"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div style={{ padding: '22px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)' }}>
                      {pet.name}
                    </h3>
                    <span className="badge badge-inprogress" style={{ textTransform: 'capitalize' }}>
                      {pet.type}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                    {pet.breed || pet.type} &bull; {pet.age} years old &bull; {pet.gender} {pet.weight && `&bull; ${pet.weight}`}
                  </div>

                  {/* Requirements / Medical */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', flex: 1 }}>
                    {pet.specialRequirements && (
                      <div style={{ backgroundColor: 'var(--background)', padding: '8px 12px', borderRadius: '6px' }}>
                        <strong style={{ color: 'var(--secondary)' }}>Special Care:</strong>{' '}
                        <span style={{ color: 'var(--text-muted)' }}>{pet.specialRequirements}</span>
                      </div>
                    )}

                    {pet.medicalInformation && (
                      <div style={{ backgroundColor: '#FDF7F2', padding: '8px 12px', borderRadius: '6px' }}>
                        <strong style={{ color: 'var(--primary)' }}>Medical Notes:</strong>{' '}
                        <span style={{ color: 'var(--text-muted)' }}>{pet.medicalInformation}</span>
                      </div>
                    )}

                    {pet.vaccinationDetails && (
                      <div style={{ backgroundColor: 'var(--accent-light)', padding: '8px 12px', borderRadius: '6px' }}>
                        <strong style={{ color: 'var(--accent-dark)' }}>Vaccines:</strong>{' '}
                        <span style={{ color: 'var(--text-muted)' }}>{pet.vaccinationDetails}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Pet Modal */}
        {modalOpen && (
          <div className="modal-overlay" onClick={() => setModalOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  {editingPet ? `Edit ${editingPet.name}'s Profile` : 'Add New Pet Profile'}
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
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div className="form-group">
                    <label className="form-label">Pet Name *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Barnaby"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Animal Type *</label>
                    <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div className="form-group">
                    <label className="form-label">Breed</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Golden Retriever"
                      value={breed}
                      onChange={(e) => setBreed(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Age (in years) *</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      className="form-input"
                      placeholder="e.g. 3"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div className="form-group">
                    <label className="form-label">Gender</label>
                    <select className="form-select" value={gender} onChange={(e) => setGender(e.target.value)}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Unknown">Unknown</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Weight</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. 28 kg"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Pet Photograph URL</label>
                  <input
                    type="url"
                    className="form-input"
                    placeholder="https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Special Requirements & Routines</label>
                  <textarea
                    className="form-textarea"
                    rows="2"
                    placeholder="Thunderstorm anxiety, preferred walking times, treats..."
                    value={specialRequirements}
                    onChange={(e) => setSpecialRequirements(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Medical Information & Medications</label>
                  <textarea
                    className="form-textarea"
                    rows="2"
                    placeholder="Allergies, prescribed meds, dietary restrictions..."
                    value={medicalInformation}
                    onChange={(e) => setMedicalInformation(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Vaccination Details</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Rabies, DHPP up to date (Valid through 2027)"
                    value={vaccinationDetails}
                    onChange={(e) => setVaccinationDetails(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '12px' }}
                >
                  {submitting ? 'Saving Profile...' : editingPet ? 'Update Pet Profile' : 'Save Pet Profile'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPets;
