'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/DemoAuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserProfile } from '@/contexts/DemoAuthContext';
import LogoutButton from '@/components/ui/LogoutButton';
import Badges from '@/components/gamification/Badges';

export default function DemoCreatorDashboard({ userProfile }: { userProfile: UserProfile }) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    bio: '',
    sampleContent: '',
  });
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [followers, setFollowers] = useState(1000);
  const [totalInvestments, setTotalInvestments] = useState(0);
  const { updateProfile } = useAuth();

  const handleSaveProfile = async () => {
    // Simulate saving profile
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsEditingProfile(false);
    alert('Profile saved successfully!');
  };

  const simulateGrowth = async () => {
    // Simulate follower growth
    const newFollowers = followers + Math.floor(Math.random() * 5000) + 1000;
    setFollowers(newFollowers);
    
    // Simulate ad revenue
    const adRevenue = Math.floor(Math.random() * 1000) + 500;
    setTotalRevenue(prev => prev + adRevenue);
    
    // Simulate new investments
    const newInvestments = Math.floor(Math.random() * 5) + 1;
    setTotalInvestments(prev => prev + newInvestments);
    
    alert(`Growth simulation complete! Gained ${newFollowers - followers} followers and earned $${adRevenue} in ad revenue!`);
  };

  if (!isEditingProfile && (!profileData.bio || !profileData.sampleContent)) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Complete Your Creator Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bio
              </label>
              <textarea
                value={profileData.bio}
                onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                placeholder="Tell us about yourself and your content..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sample Content
              </label>
              <textarea
                value={profileData.sampleContent}
                onChange={(e) => setProfileData({ ...profileData, sampleContent: e.target.value })}
                placeholder="Share a sample of your content or a description..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
              />
            </div>
            <Button onClick={handleSaveProfile} className="w-full bg-purple-600 hover:bg-purple-700">
              Complete Profile
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
      {/* Header */}
      <header className="glass-effect border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🎨</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">Creator Dashboard</h1>
                <p className="text-gray-600 text-sm">Welcome back, {userProfile.displayName}! ✨</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold gradient-text">${totalRevenue.toFixed(2)}</p>
              </div>
              <LogoutButton />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-purple-600">
                      {userProfile.displayName.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{userProfile.displayName}</h3>
                    <p className="text-gray-600 mb-4">{profileData.bio}</p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-purple-600">{followers.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Followers</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-600">{totalInvestments}</p>
                        <p className="text-sm text-gray-600">Total Invested</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-blue-600">{Math.floor(Math.random() * 100) + 1}</p>
                        <p className="text-sm text-gray-600">Discovery Index</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sample Content */}
            <Card>
              <CardHeader>
                <CardTitle>Sample Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="text-gray-700">"{profileData.sampleContent}"</p>
                </div>
              </CardContent>
            </Card>

            {/* Growth Simulation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="investment-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span>🚀</span>
                    <span>Growth Simulation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Simulate growth events like viral content, brand partnerships, or follower milestones. 
                    Watch your revenue grow and share the success with your investors!
                  </p>
                  <Button 
                    onClick={simulateGrowth} 
                    className="instagram-button w-full h-12 text-lg font-semibold"
                  >
                    🎯 Simulate Growth Event
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Revenue Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="stats-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span>💰</span>
                    <span>Revenue Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                      <p className="text-sm text-gray-600">Total Revenue</p>
                      <p className="text-3xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                      <p className="text-sm text-gray-600">Your Share (70%)</p>
                      <p className="text-2xl font-bold gradient-text">${(totalRevenue * 0.7).toFixed(2)}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                      <p className="text-sm text-gray-600">Investors Share (20%)</p>
                      <p className="text-2xl font-bold text-blue-600">${(totalRevenue * 0.2).toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Badges 
                userRole="creator" 
                userStats={{
                  totalInvestments,
                  totalEarnings: 0,
                  totalRevenue,
                  followers,
                }} 
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
