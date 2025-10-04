'use client';

import React from 'react';
import { useAuth } from '@/contexts/DemoAuthContext';
import { Button } from '@/components/ui/button';

export default function LogoutButton() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <Button 
      onClick={handleLogout}
      variant="outline"
      className="text-gray-600 hover:text-gray-800"
    >
      Logout
    </Button>
  );
}
