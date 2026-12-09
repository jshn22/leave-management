import React, { useEffect, useState } from 'react';
import api from '../services/api';

const StudentProfile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await api.get('/users/profile');
        setUser(response.data);
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    fetchUserProfile();
  }, []);

  const handleUpdateLevel = async (newLevel) => {
    try {
      await api.put('/users/profile/level', { level: newLevel });
      setUser((prevUser) => ({ ...prevUser, level: newLevel }));
    } catch (error) {
      console.error('Error updating user level:', error);
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-container">
      <h1>Student Profile</h1>
      <div className="profile-field">
        <label>Name:</label>
        <span className="profile-value">{user.name}</span>
      </div>
      <div className="profile-field">
        <label>Email:</label>
        <span className="profile-value">{user.email}</span>
      </div>
      <div className="profile-field">
        <label>Level:</label>
        <select
          value={user.level}
          onChange={(e) => handleUpdateLevel(e.target.value)}
          className="input-field"
        >
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>
    </div>
  );
};

export default StudentProfile;