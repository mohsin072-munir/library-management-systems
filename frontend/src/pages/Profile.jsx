import React from 'react';

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <h1>My Profile</h1>
        </div>
        <div className="profile-info">
          <div className="info-row"><strong>Name:</strong><span>{user?.name}</span></div>
          <div className="info-row"><strong>Email:</strong><span>{user?.email}</span></div>
        </div>
      </div>
    </div>
  );
};

export default Profile;