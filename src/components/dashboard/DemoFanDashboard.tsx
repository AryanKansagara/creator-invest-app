'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/DemoAuthContext';
import { demoCreators, demoInvestments } from '@/lib/demo-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserProfile } from '@/contexts/DemoAuthContext';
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
  fanId: string;
  fanName: string;
  amount: number;
  timestamp: Date;
  revenueShare: number;
}

export default function DemoFanDashboard({ userProfile }: { userProfile: UserProfile }) {
  const [creators, setCreators] = useState<Creator[]>(demoCreators.map(creator => ({
    ...creator,
    isInvested: false,
    userInvestment: 0,
  })));
  const [investments, setInvestments] = useState<Investment[]>(demoInvestments);
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [selectedCreator, setSelectedCreator] = useState<string | null>(null);
  const [totalEarnings, setTotalEarnings] = useState(
    demoInvestments.reduce((sum, inv) => sum + inv.revenueShare, 0)
  );
  const { updateProfile } = useAuth();

  const handleInvest = async (creatorId: string) => {
    const amount = parseFloat(investmentAmount);
    if (!amount || amount <= 0 || amount > userProfile.walletBalance) {
      alert('Invalid investment amount. Please enter a valid amount within your balance.');
      return;
    }

    // Simulate investment
    const newInvestment: Investment = {
      id: `inv-${Date.now()}`,
      fanId: userProfile.uid,
      fanName: userProfile.displayName,
      creatorId,
      amount,
      timestamp: new Date(),
      revenueShare: 0,
    };

    setInvestments(prev => [newInvestment, ...prev]);
    
    // Update creator's total investments
    setCreators(prev => prev.map(creator => 
      creator.id === creatorId 
        ? { ...creator, totalInvestments: creator.totalInvestments + amount }
        : creator
    ));

    // Update fan's wallet balance
    await updateProfile({
      walletBalance: userProfile.walletBalance - amount,
    });

    setInvestmentAmount('');
    setSelectedCreator(null);
    
    // Show success message with animation
    const creatorName = creators.find(c => c.id === creatorId)?.displayName;
    alert(`🎉 Successfully invested $${amount.toFixed(2)} in ${creatorName}!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
      {/* Header */}
      <header className="glass-effect border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">CI</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">Creator Invest</h1>
                <p className="text-gray-600 text-sm">Welcome back, {userProfile.displayName}! 👋</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-gray-600">Wallet Balance</p>
                <p className="text-2xl font-bold gradient-text">{userProfile.walletBalance.toFixed(2)} tokens</p>
              </div>
              <LogoutButton />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Discovery Feed */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold gradient-text">Discover Creators</h2>
              <div className="text-sm text-gray-600">
                {creators.length} creators available
              </div>
            </div>
            <div className="space-y-6">
              {creators.map((creator, index) => (
                <motion.div
                  key={creator.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="investment-card overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-2xl font-bold text-white">
                            {creator.displayName.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{creator.displayName}</h3>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs bg-pink-100 text-pink-600 px-2 py-1 rounded-full">
                                #{creator.discoveryIndex} trending
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-600 mb-4 leading-relaxed">{creator.bio}</p>
                          
                          <div className="grid grid-cols-3 gap-4 mb-4">
                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                              <div className="text-lg font-bold text-purple-600">{creator.followers.toLocaleString()}</div>
                              <div className="text-xs text-gray-600">Followers</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                              <div className="text-lg font-bold text-green-600">${creator.totalInvestments.toFixed(0)}</div>
                              <div className="text-xs text-gray-600">Invested</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded-xl">
                              <div className="text-lg font-bold text-blue-600">{creator.discoveryIndex}%</div>
                              <div className="text-xs text-gray-600">Discovery</div>
                            </div>
                          </div>
                          
                          {creator.sampleContent && (
                            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl mb-4 border border-purple-100">
                              <p className="text-sm text-gray-700 italic">"{creator.sampleContent}"</p>
                            </div>
                          )}
                          
                          <div className="flex items-center space-x-3">
                            <div className="flex-1">
                              <Input
                                type="number"
                                step="0.01"
                                min="0.01"
                                max={userProfile.walletBalance}
                                placeholder="Enter amount (e.g., 50.00)"
                                value={selectedCreator === creator.id ? investmentAmount : ''}
                                onChange={(e) => setInvestmentAmount(e.target.value)}
                                className="h-12 border-2 border-gray-200 focus:border-pink-400 rounded-xl transition-all duration-300"
                              />
                            </div>
                            <Button
                              onClick={() => {
                                setSelectedCreator(creator.id);
                                handleInvest(creator.id);
                              }}
                              disabled={!investmentAmount || parseFloat(investmentAmount) <= 0 || parseFloat(investmentAmount) > userProfile.walletBalance}
                              className="instagram-button h-12 px-8"
                            >
                              💰 Invest
                            </Button>
                          </div>
                          
                          {selectedCreator === creator.id && investmentAmount && (
                            <div className="mt-3 text-sm text-gray-600">
                              <p>You're about to invest <span className="font-semibold text-pink-600">${parseFloat(investmentAmount || '0').toFixed(2)}</span> in {creator.displayName}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Portfolio Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="stats-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span>📊</span>
                    <span>Portfolio Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                      <p className="text-sm text-gray-600">Total Investments</p>
                      <p className="text-3xl font-bold gradient-text">{investments.length}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                      <p className="text-sm text-gray-600">Total Earnings</p>
                      <p className="text-3xl font-bold text-green-600">${totalEarnings.toFixed(2)}</p>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                      <p className="text-sm text-gray-600">Active Investments</p>
                      <p className="text-3xl font-bold text-blue-600">{investments.filter(inv => inv.revenueShare > 0).length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Investments */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="stats-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span>💼</span>
                    <span>Recent Investments</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {investments.slice(0, 5).map((investment, index) => (
                      <motion.div
                        key={investment.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:shadow-md transition-all duration-300"
                      >
                        <div>
                          <p className="font-medium text-sm text-gray-900">{investment.creatorId}</p>
                          <p className="text-xs text-gray-600">
                            {investment.timestamp.toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">${investment.amount.toFixed(2)}</p>
                          <p className="text-xs text-green-600 font-medium">
                            +${investment.revenueShare.toFixed(2)}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                    {investments.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <p>No investments yet</p>
                        <p className="text-sm">Start investing in creators above!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Badges 
                userRole="fan" 
                userStats={{
                  totalInvestments: investments.length,
                  totalEarnings,
                  totalRevenue: 0,
                  followers: 0,
                }} 
              />
            </motion.div>

            {/* Leaderboard */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Leaderboard />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
