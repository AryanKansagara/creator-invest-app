'use client';

import React from 'react';
import AuthForm from '@/components/auth/AuthForm';
import DemoFanDashboard from '@/components/dashboard/DemoFanDashboard';
import DemoCreatorDashboard from '@/components/dashboard/DemoCreatorDashboard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { DemoAuthProvider, useAuth } from '@/contexts/DemoAuthContext';

function DemoApp() {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user || !userProfile) {
    return <AuthForm />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {userProfile.role === 'fan' ? (
        <DemoFanDashboard userProfile={userProfile} />
      ) : (
        <DemoCreatorDashboard userProfile={userProfile} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <DemoAuthProvider>
      <DemoApp />
    </DemoAuthProvider>
  );
}
