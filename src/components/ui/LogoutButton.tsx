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
      className="border-2 border-gray-200 hover:border-pink-400 text-gray-600 hover:text-pink-600 rounded-xl px-4 py-2 transition-all duration-300 hover:bg-pink-50"
    >
      Logout
    </Button>
  );
}
