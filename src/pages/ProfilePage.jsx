import { useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext'; 

const ProfilePage = () => {
  const { t } = useSettings();
  const { user, setUser } = useAuth(); 

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    medicalId: user?.medicalId || '',
    email: user?.email || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setUser({ ...user, ...formData });
    alert("Profile updated successfully!");
  };

  return (
    <div className="container" style={{ alignItems: 'flex-start', paddingTop: '100px' }}>
      <div className="card">
        <div className="header">
          <h1 className="title">{t('profile') || 'User Profile'}</h1>
          <p className="subtitle">Update your professional information</p>
        </div>
        <div className="content">
          <form className="form">
            <div className="field">
              <label>Full Name</label>
              <input 
                name="fullName" 
                type="text" 
                value={formData.fullName} 
                onChange={handleChange} 
              />
            </div>
            <div className="field">
              <label>Medical ID</label>
              <input 
                name="medicalId" 
                type="text" 
                value={formData.medicalId} 
                onChange={handleChange} 
              />
            </div>
            <div className="field">
              <label>Email</label>
              <input 
                name="email" 
                type="email" 
                value={formData.email} 
                onChange={handleChange} 
              />
            </div>
            
            <div className="actions">
              <button className="primary" type="button" onClick={handleSave}>
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;