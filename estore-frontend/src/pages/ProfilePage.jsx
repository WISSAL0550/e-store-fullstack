import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  getProfileByUserId,
  createProfile,
  updateProfile
} from '../services/profileService';

const ProfilePage = () => {
  const { user } = useAuth();

  const [profileId, setProfileId] = useState(null);
  const [form, setForm] = useState({
    phone: '',
    address: '',
    city: '',
    country: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        const data = await getProfileByUserId(user.id);

        setProfileId(data.id);
        setForm({
          phone: data.phone || '',
          address: data.address || '',
          city: data.city || '',
          country: data.country || ''
        });
      } catch (error) {
        // Si le profil n'existe pas encore, on laisse le formulaire vide
        console.error('Erreur profil:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      let savedProfile;

      if (profileId) {
        savedProfile = await updateProfile(profileId, form);
      } else {
        savedProfile = await createProfile(user.id, form);
      }

      setProfileId(savedProfile.id);
      setForm({
        phone: savedProfile.phone || '',
        address: savedProfile.address || '',
        city: savedProfile.city || '',
        country: savedProfile.country || ''
      });

      setMessage('Profil mis à jour avec succès !');
      setMessageType('success');
    } catch (error) {
      setMessage('Erreur lors de la mise à jour');
      setMessageType('error');
      console.error('Erreur sauvegarde profil:', error);
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return (
      <div className="profile-page profile-page-center">
        <p className="detail-status-text">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1 className="profile-title">Mon Profil</h1>

        <div className="profile-card">
          <h2 className="profile-card-title">Informations du compte</h2>

          <div className="profile-info-grid">
            <div>
              <p className="profile-info-label">Prénom</p>
              <p className="profile-info-value">{user?.firstName}</p>
            </div>

            <div>
              <p className="profile-info-label">Nom</p>
              <p className="profile-info-value">{user?.lastName}</p>
            </div>

            <div className="profile-info-full">
              <p className="profile-info-label">Email</p>
              <p className="profile-info-value">{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="profile-card">
          <h2 className="profile-card-title profile-card-title-spaced">
            Informations personnelles
          </h2>

          {message && (
            <div className={`alert ${messageType === 'success' ? 'alert-success' : 'alert-error'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSave} className="profile-form">
            <div>
              <label className="form-label">Téléphone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="06 00 00 00 00"
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Adresse</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="123 Rue exemple"
                className="form-input"
              />
            </div>

            <div className="profile-form-grid">
              <div>
                <label className="form-label">Ville</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Casablanca"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Pays</label>
                <input
                  type="text"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  placeholder="Maroc"
                  className="form-input"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-submit"
            >
              {saving ? 'Sauvegarde...' : 'Sauvegarder'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;