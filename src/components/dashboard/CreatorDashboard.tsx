'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { collection, query, where, onSnapshot, doc, updateDoc, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserProfile } from '@/contexts/AuthContext';
import LogoutButton from '@/components/ui/LogoutButton';
import Badges from '@/components/gamification/Badges';

interface CreatorProfile {
  id: string;
  displayName: string;
  bio: string;
  avatar?: string;
  sampleContent: string;
  followers: number;
  totalInvestments: number;
  discoveryIndex: number;
  totalRevenue: number;
  isProfileComplete: boolean;
}

interface Investment {
  id: string;
  fanId: string;
  fanName: string;
  amount: number;
  timestamp: Date;
  revenueShare: number;
}

export default function CreatorDashboard({ userProfile }: { userProfile: UserProfile }) {
  const [creatorProfile, setCreatorProfile] = useState<CreatorProfile | null>(null);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    bio: '',
    sampleContent: '',
  });
  const [totalRevenue, setTotalRevenue] = useState(0);
  const { updateProfile } = useAuth();

  useEffect(() => {
    // Listen to creator's profile
    const creatorQuery = query(collection(db, 'creators'), where('uid', '==', userProfile.uid));
    const unsubscribeCreator = onSnapshot(creatorQuery, (snapshot) => {
      if (!snapshot.empty) {
        const creatorData = snapshot.docs[0].data() as CreatorProfile;
        setCreatorProfile(creatorData);
        setProfileData({
          bio: creatorData.bio || '',
          sampleContent: creatorData.sampleContent || '',
        });
        setTotalRevenue(creatorData.totalRevenue || 0);
      }
    });

    // Listen to creator's investments
    const investmentsQuery = query(collection(db, 'investments'), where('creatorId', '==', userProfile.uid));
    const unsubscribeInvestments = onSnapshot(investmentsQuery, (snapshot) => {
      const investmentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp.toDate(),
      })) as Investment[];
      setInvestments(investmentsData);
    });

    return () => {
      unsubscribeCreator();
      unsubscribeInvestments();
    };
  }, [userProfile.uid]);

  const handleSaveProfile = async () => {
    try {
      const creatorData = {
        uid: userProfile.uid,
        displayName: userProfile.displayName,
        bio: profileData.bio,
        sampleContent: profileData.sampleContent,
        followers: Math.floor(Math.random() * 10000) + 1000, // Simulated followers
        totalInvestments: 0,
        discoveryIndex: Math.floor(Math.random() * 100) + 1, // Simulated discovery index
        totalRevenue: 0,
        isProfileComplete: true,
        createdAt: new Date(),
      };

      // Check if creator profile exists
      const creatorQuery = query(collection(db, 'creators'), where('uid', '==', userProfile.uid));
      const snapshot = await creatorQuery.get();
      
      if (snapshot.empty) {
        // Create new creator profile
        await addDoc(collection(db, 'creators'), creatorData);
      } else {
        // Update existing profile
        await updateDoc(snapshot.docs[0].ref, {
          bio: profileData.bio,
          sampleContent: profileData.sampleContent,
          isProfileComplete: true,
        });
      }

      setIsEditingProfile(false);
    } catch (error) {
      console.error('Failed to save profile:', error);
      alert('Failed to save profile. Please try again.');
    }
  };

  const simulateGrowth = async () => {
    if (!creatorProfile) return;

    try {
      // Simulate follower growth
      const newFollowers = creatorProfile.followers + Math.floor(Math.random() * 5000) + 1000;
      
      // Simulate ad revenue
      const adRevenue = Math.floor(Math.random() * 1000) + 500;
      
      // Update creator profile
      const creatorQuery = query(collection(db, 'creators'), where('uid', '==', userProfile.uid));
      const snapshot = await creatorQuery.get();
      
      if (!snapshot.empty) {
        await updateDoc(snapshot.docs[0].ref, {
          followers: newFollowers,
          totalRevenue: creatorProfile.totalRevenue + adRevenue,
          discoveryIndex: Math.min(100, creatorProfile.discoveryIndex + Math.floor(Math.random() * 10) + 1),
        });
      }

      // Distribute revenue to investors (70% creator, 20% investors, 10% platform)
      const investorShare = adRevenue * 0.2;
      const totalInvestments = investments.reduce((sum, inv) => sum + inv.amount, 0);
      
      if (totalInvestments > 0) {
        // Update each investment with revenue share
        for (const investment of investments) {
          const share = (investment.amount / totalInvestments) * investorShare;
          await updateDoc(doc(db, 'investments', investment.id), {
            revenueShare: investment.revenueShare + share,
          });
        }
      }

      alert(`Growth simulation complete! Gained ${newFollowers - creatorProfile.followers} followers and earned $${adRevenue} in ad revenue!`);
    } catch (error) {
      console.error('Growth simulation failed:', error);
      alert('Growth simulation failed. Please try again.');
    }
  };

  if (!creatorProfile || !creatorProfile.isProfileComplete) {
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Creator Dashboard</h1>
              <p className="text-gray-600">Welcome back, {userProfile.displayName}!</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
              <div className="mt-2">
                <LogoutButton />
              </div>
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
                    <p className="text-gray-600 mb-4">{creatorProfile.bio}</p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-purple-600">{creatorProfile.followers.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Followers</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-600">{creatorProfile.totalInvestments}</p>
                        <p className="text-sm text-gray-600">Total Invested</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-blue-600">{creatorProfile.discoveryIndex}</p>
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
                  <p className="text-gray-700">"{creatorProfile.sampleContent}"</p>
                </div>
              </CardContent>
            </Card>

            {/* Growth Simulation */}
            <Card>
              <CardHeader>
                <CardTitle>Growth Simulation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Simulate growth events like viral content, brand partnerships, or follower milestones.
                </p>
                <Button onClick={simulateGrowth} className="bg-purple-600 hover:bg-purple-700">
                  Simulate Growth Event
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Revenue Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Your Share (70%)</p>
                    <p className="text-xl font-bold">${(totalRevenue * 0.7).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Investors Share (20%)</p>
                    <p className="text-xl font-bold">${(totalRevenue * 0.2).toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Investments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Investments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {investments.slice(0, 5).map((investment) => (
                    <div key={investment.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium text-sm">{investment.fanName}</p>
                        <p className="text-xs text-gray-600">
                          {investment.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${investment.amount}</p>
                        <p className="text-xs text-green-600">
                          +${investment.revenueShare.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Badges */}
            <Badges 
              userRole="creator" 
              userStats={{
                totalInvestments: investments.length,
                totalEarnings: 0,
                totalRevenue,
                followers: creatorProfile?.followers || 0,
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
