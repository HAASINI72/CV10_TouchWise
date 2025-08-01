
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  emergencyContacts: string[];
  isContactModalNeeded: boolean;
  login: () => void;
  logout: () => void;
  setEmergencyContacts: (contacts: string[]) => void;
  hideContactModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emergencyContacts, setEmergencyContactsState] = useState<string[]>([]);
  const [isContactModalNeeded, setIsContactModalNeeded] = useState(false);

  useEffect(() => {
    // On initial load, try to get contacts from localStorage
    try {
        const storedContacts = localStorage.getItem('emergencyContacts');
        if (storedContacts) {
            setEmergencyContactsState(JSON.parse(storedContacts));
        }
    } catch (error) {
        console.error("Failed to parse emergency contacts from localStorage", error);
    }
  }, []);

  const login = () => {
    setIsAuthenticated(true);
    // After logging in, check if it's a new signup to decide if the modal is needed.
    try {
      const isNewSignup = localStorage.getItem('isNewSignup') === 'true';
      const storedContacts = localStorage.getItem('emergencyContacts');
      // Show modal only if it's a new signup and contacts are not already set.
      if (isNewSignup && (!storedContacts || JSON.parse(storedContacts).length < 2)) {
        setIsContactModalNeeded(true);
      } else {
        setIsContactModalNeeded(false);
      }
    } catch (error) {
      console.error("Failed to check emergency contact status", error);
      setIsContactModalNeeded(false);
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    // As a safeguard, clear the signup flag on logout.
    try {
        localStorage.removeItem('isNewSignup');
    } catch (error) {
        console.error("Could not remove signup flag from localStorage on logout", error);
    }
  };
  
  const setEmergencyContacts = (contacts: string[]) => {
      try {
          localStorage.setItem('emergencyContacts', JSON.stringify(contacts));
          // Once contacts are saved, remove the flag indicating a new signup.
          localStorage.removeItem('isNewSignup');
          setEmergencyContactsState(contacts);
          setIsContactModalNeeded(false); // Hide modal once contacts are set
      } catch (error) {
          console.error("Failed to save emergency contacts to localStorage", error);
      }
  };

  const hideContactModal = () => {
    setIsContactModalNeeded(false);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, emergencyContacts, isContactModalNeeded, login, logout, setEmergencyContacts, hideContactModal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};