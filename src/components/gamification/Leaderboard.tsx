'use client';

import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface LeaderboardEntry {
  id: string;
  displayName: string;
  role: 'fan' | 'creator';
  totalEarnings: number;
  totalInvestments: number;
  rank: number;
  badge: string;
}

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This would typically aggregate data from multiple collections
    // For demo purposes, we'll create some mock data
    const mockLeaderboard: LeaderboardEntry[] = [
      {
        id: '1',
        displayName: 'Alex Chen',
        role: 'fan',
        totalEarnings: 1250,
        totalInvestments: 5,
        rank: 1,
        badge: '🎯 Talent Spotter'
      },
      {
        id: '2',
        displayName: 'Sarah Johnson',
        role: 'fan',
        totalEarnings: 980,
        totalInvestments: 3,
        rank: 2,
        badge: '💎 Early Investor'
      },
      {
        id: '3',
        displayName: 'Mike Rodriguez',
        role: 'creator',
        totalEarnings: 2100,
        totalInvestments: 0,
        rank: 3,
        badge: '🚀 Rising Star'
      },
      {
        id: '4',
        displayName: 'Emma Wilson',
        role: 'fan',
        totalEarnings: 750,
        totalInvestments: 4,
        rank: 4,
        badge: '📈 Growth Hunter'
      },
      {
        id: '5',
        displayName: 'David Kim',
        role: 'creator',
        totalEarnings: 1800,
        totalInvestments: 0,
        rank: 5,
        badge: '⭐ Content Creator'
      }
    ];

    setLeaderboard(mockLeaderboard);
    setLoading(false);
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRoleColor = (role: 'fan' | 'creator') => {
    return role === 'fan' ? 'text-purple-600' : 'text-green-600';
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>🏆 Leaderboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🏆</span>
          <span>Leaderboard</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {leaderboard.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-lg font-bold">{getRankIcon(entry.rank)}</span>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">{entry.displayName}</span>
                    <span className={`text-xs px-2 py-1 rounded-full bg-gray-200 ${getRoleColor(entry.role)}`}>
                      {entry.role}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">{entry.badge}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-green-600">${entry.totalEarnings}</div>
                <div className="text-xs text-gray-600">
                  {entry.role === 'fan' ? `${entry.totalInvestments} investments` : 'Creator'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
