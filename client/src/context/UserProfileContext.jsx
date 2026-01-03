import React, { createContext, useContext, useState, useEffect } from 'react';

const UserProfileContext = createContext();

export const UserProfileProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState({
    name: '',
    avatar: '',
  });

  // Load profile from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile));
      } catch (error) {
        console.error('Error loading user profile:', error);
      }
    }
  }, []);

  // Save profile to localStorage
  const saveProfile = (profile) => {
    setUserProfile(profile);
    localStorage.setItem('userProfile', JSON.stringify(profile));
  };

  const updateName = (name) => {
    const newProfile = { ...userProfile, name };
    saveProfile(newProfile);
  };

  const updateAvatar = (avatar) => {
    const newProfile = { ...userProfile, avatar };
    saveProfile(newProfile);
  };

  const clearProfile = () => {
    setUserProfile({ name: '', avatar: '' });
    localStorage.removeItem('userProfile');
  };

  return (
    <UserProfileContext.Provider value={{ 
      userProfile, 
      updateName, 
      updateAvatar, 
      saveProfile,
      clearProfile 
    }}>
      {children}
    </UserProfileContext.Provider>
  );
};

export const useUserProfile = () => {
  const context = useContext(UserProfileContext);
  if (!context) {
    throw new Error('useUserProfile must be used within a UserProfileProvider');
  }
  return context;
};
