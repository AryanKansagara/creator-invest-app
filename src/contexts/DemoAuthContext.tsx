'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { demoUsers, demoCreators, demoInvestments } from '@/lib/demo-data';

interface UserProfile {
  uid: string;
  email: string;
  role: 'fan' | 'creator';
  displayName: string;
  bio?: string;
  avatar?: string;
  walletBalance: number;
  createdAt: Date;
}

interface AuthContextType {
  user: any;
  userProfile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, role: 'fan' | 'creator', displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function DemoAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = demoUsers.find(u => u.email === email);
    if (foundUser) {
      setUser({ uid: foundUser.uid, email: foundUser.email });
      setUserProfile(foundUser);
    } else {
      throw new Error('User not found');
    }
    
    setLoading(false);
  };

  const signUp = async (email: string, password: string, role: 'fan' | 'creator', displayName: string) => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: UserProfile = {
      uid: `demo-${role}-${Date.now()}`,
      email,
      role,
      displayName,
      walletBalance: role === 'fan' ? 1000 : 0,
      createdAt: new Date(),
    };
    
    setUser({ uid: newUser.uid, email: newUser.email });
    setUserProfile(newUser);
    
    setLoading(false);
  };

  const logout = async () => {
    setUser(null);
    setUserProfile(null);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!userProfile) return;
    
    const updatedProfile = { ...userProfile, ...updates };
    setUserProfile(updatedProfile);
  };

  const value = {
    user,
    userProfile,
    loading,
    signIn,
    signUp,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
