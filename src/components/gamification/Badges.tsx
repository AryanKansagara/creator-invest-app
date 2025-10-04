'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progress?: number;
  maxProgress?: number;
}

interface BadgesProps {
  userRole: 'fan' | 'creator';
  userStats: {
    totalInvestments: number;
    totalEarnings: number;
    totalRevenue: number;
    followers: number;
  };
}

export default function Badges({ userRole, userStats }: BadgesProps) {
  const getBadges = (): Badge[] => {
    if (userRole === 'fan') {
      return [
        {
          id: 'first-investment',
          name: 'First Investment',
          description: 'Make your first investment',
          icon: '🎯',
          earned: userStats.totalInvestments >= 1,
        },
        {
          id: 'early-investor',
          name: 'Early Investor',
          description: 'Invest in 5 different creators',
          icon: '💎',
          earned: userStats.totalInvestments >= 5,
          progress: userStats.totalInvestments,
          maxProgress: 5,
        },
        {
          id: 'talent-spotter',
          name: 'Talent Spotter',
          description: 'Earn $1000+ from investments',
          icon: '🔍',
          earned: userStats.totalEarnings >= 1000,
          progress: userStats.totalEarnings,
          maxProgress: 1000,
        },
        {
          id: 'portfolio-master',
          name: 'Portfolio Master',
          description: 'Earn $5000+ from investments',
          icon: '📊',
          earned: userStats.totalEarnings >= 5000,
          progress: userStats.totalEarnings,
          maxProgress: 5000,
        },
        {
          id: 'growth-hunter',
          name: 'Growth Hunter',
          description: 'Invest in 10 different creators',
          icon: '📈',
          earned: userStats.totalInvestments >= 10,
          progress: userStats.totalInvestments,
          maxProgress: 10,
        },
      ];
    } else {
      return [
        {
          id: 'first-investment-received',
          name: 'First Investment',
          description: 'Receive your first investment',
          icon: '💰',
          earned: userStats.totalInvestments >= 1,
        },
        {
          id: 'rising-star',
          name: 'Rising Star',
          description: 'Reach 1000 followers',
          icon: '🚀',
          earned: userStats.followers >= 1000,
          progress: userStats.followers,
          maxProgress: 1000,
        },
        {
          id: 'content-creator',
          name: 'Content Creator',
          description: 'Generate $1000+ in revenue',
          icon: '⭐',
          earned: userStats.totalRevenue >= 1000,
          progress: userStats.totalRevenue,
          maxProgress: 1000,
        },
        {
          id: 'viral-sensation',
          name: 'Viral Sensation',
          description: 'Reach 10,000 followers',
          icon: '🔥',
          earned: userStats.followers >= 10000,
          progress: userStats.followers,
          maxProgress: 10000,
        },
        {
          id: 'revenue-champion',
          name: 'Revenue Champion',
          description: 'Generate $10,000+ in revenue',
          icon: '👑',
          earned: userStats.totalRevenue >= 10000,
          progress: userStats.totalRevenue,
          maxProgress: 10000,
        },
      ];
    }
  };

  const badges = getBadges();
  const earnedBadges = badges.filter(badge => badge.earned);
  const progressBadges = badges.filter(badge => !badge.earned && badge.progress !== undefined);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🏅</span>
          <span>Badges</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Earned Badges */}
          {earnedBadges.length > 0 && (
            <div>
              <h4 className="font-semibold text-green-600 mb-2">Earned Badges</h4>
              <div className="grid grid-cols-2 gap-2">
                {earnedBadges.map((badge) => (
                  <div key={badge.id} className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg">
                    <span className="text-lg">{badge.icon}</span>
                    <div>
                      <div className="font-medium text-sm">{badge.name}</div>
                      <div className="text-xs text-gray-600">{badge.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Progress Badges */}
          {progressBadges.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-600 mb-2">In Progress</h4>
              <div className="space-y-2">
                {progressBadges.map((badge) => (
                  <div key={badge.id} className="p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg opacity-50">{badge.icon}</span>
                        <span className="font-medium text-sm">{badge.name}</span>
                      </div>
                      <span className="text-xs text-gray-600">
                        {badge.progress}/{badge.maxProgress}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${Math.min(100, ((badge.progress || 0) / (badge.maxProgress || 1)) * 100)}%` 
                        }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{badge.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {badges.length === 0 && (
            <div className="text-center text-gray-500 py-4">
              No badges available yet. Start using the platform to earn badges!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
