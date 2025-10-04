'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserProfile } from '@/contexts/AuthContext';
import LogoutButton from '@/components/ui/LogoutButton';
import Leaderboard from '@/components/gamification/Leaderboard';
import Badges from '@/components/gamification/Badges';

interface Creator {
  id: string;
  displayName: string;
  bio: string;
  avatar?: string;
  sampleContent: string;
  followers: number;
  totalInvestments: number;
  discoveryIndex: number;
  isInvested: boolean;
  userInvestment?: number;
}

interface Investment {
  id: string;
  creatorId: string;
  creatorName: string;
  amount: number;
  timestamp: Date;
  revenueShare: number;
}

export default function FanDashboard({ userProfile }: { userProfile: UserProfile }) {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [selectedCreator, setSelectedCreator] = useState<string | null>(null);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const { updateProfile } = useAuth();

  useEffect(() => {
    // Listen to creators collection
    const creatorsQuery = query(collection(db, 'creators'), orderBy('discoveryIndex', 'desc'));
    const unsubscribeCreators = onSnapshot(creatorsQuery, (snapshot) => {
      const creatorsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        isInvested: false,
        userInvestment: 0,
      })) as Creator[];
      setCreators(creatorsData);
    });

    // Listen to user's investments
    const investmentsQuery = query(collection(db, 'investments'), orderBy('timestamp', 'desc'));
    const unsubscribeInvestments = onSnapshot(investmentsQuery, (snapshot) => {
      const investmentsData = snapshot.docs
        .filter(doc => doc.data().fanId === userProfile.uid)
        .map(doc => ({
          id: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp.toDate(),
        })) as Investment[];
      setInvestments(investmentsData);
      
      // Calculate total earnings
      const earnings = investmentsData.reduce((sum, inv) => sum + inv.revenueShare, 0);
      setTotalEarnings(earnings);
    });

    return () => {
      unsubscribeCreators();
      unsubscribeInvestments();
    };
  }, [userProfile.uid]);

  const handleInvest = async (creatorId: string) => {
    const amount = parseInt(investmentAmount);
    if (!amount || amount <= 0 || amount > userProfile.walletBalance) {
      alert('Invalid investment amount');
      return;
    }

    try {
      // Create investment record
      const investmentData = {
        fanId: userProfile.uid,
        fanName: userProfile.displayName,
        creatorId,
        amount,
        timestamp: new Date(),
        revenueShare: 0,
      };

      // Add to investments collection
      await updateDoc(doc(db, 'investments', `${userProfile.uid}_${creatorId}_${Date.now()}`), investmentData);

      // Update creator's total investments
      const creatorRef = doc(db, 'creators', creatorId);
      await updateDoc(creatorRef, {
        totalInvestments: arrayUnion(amount),
      });

      // Update fan's wallet balance
      await updateProfile({
        walletBalance: userProfile.walletBalance - amount,
      });

      setInvestmentAmount('');
      setSelectedCreator(null);
    } catch (error) {
      console.error('Investment failed:', error);
      alert('Investment failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Creator Invest</h1>
              <p className="text-gray-600">Welcome back, {userProfile.displayName}!</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Wallet Balance</p>
              <p className="text-2xl font-bold text-purple-600">{userProfile.walletBalance} tokens</p>
              <div className="mt-2">
                <LogoutButton />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Discovery Feed */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-6">Discover Creators</h2>
            <div className="space-y-4">
              {creators.map((creator) => (
                <Card key={creator.id} className="investment-card overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-purple-600">
                          {creator.displayName.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{creator.displayName}</h3>
                        <p className="text-gray-600 mb-2">{creator.bio}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                          <span>👥 {creator.followers.toLocaleString()} followers</span>
                          <span>💰 {creator.totalInvestments} total invested</span>
                          <span>📈 Discovery Index: {creator.discoveryIndex}</span>
                        </div>
                        {creator.sampleContent && (
                          <div className="bg-gray-100 p-3 rounded-lg mb-4">
                            <p className="text-sm text-gray-700">"{creator.sampleContent}"</p>
                          </div>
                        )}
                        <div className="flex items-center space-x-2">
                          <Input
                            type="number"
                            placeholder="Investment amount"
                            value={selectedCreator === creator.id ? investmentAmount : ''}
                            onChange={(e) => setInvestmentAmount(e.target.value)}
                            className="w-32"
                          />
                          <Button
                            onClick={() => {
                              setSelectedCreator(creator.id);
                              handleInvest(creator.id);
                            }}
                            disabled={!investmentAmount || parseInt(investmentAmount) <= 0}
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            Invest
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Portfolio Summary */}
            <Card className="stats-card">
              <CardHeader>
                <CardTitle>Portfolio Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Investments</p>
                    <p className="text-2xl font-bold">{investments.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Earnings</p>
                    <p className="text-2xl font-bold text-green-600">${totalEarnings.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Active Investments</p>
                    <p className="text-2xl font-bold">{investments.filter(inv => inv.revenueShare > 0).length}</p>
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
                        <p className="font-medium text-sm">{investment.creatorName}</p>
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
              userRole="fan" 
              userStats={{
                totalInvestments: investments.length,
                totalEarnings,
                totalRevenue: 0,
                followers: 0,
              }} 
            />

            {/* Leaderboard */}
            <Leaderboard />
          </div>
        </div>
      </div>
    </div>
  );
}
