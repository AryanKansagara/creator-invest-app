// Demo data for testing without Firebase
export const demoUsers = [
  {
    uid: 'demo-fan-1',
    email: 'fan@demo.com',
    role: 'fan' as const,
    displayName: 'Demo Fan',
    walletBalance: 1000,
    createdAt: new Date(),
  },
  {
    uid: 'demo-creator-1',
    email: 'creator@demo.com',
    role: 'creator' as const,
    displayName: 'Demo Creator',
    walletBalance: 0,
    createdAt: new Date(),
  }
];

export const demoCreators = [
  {
    id: 'creator-1',
    uid: 'demo-creator-1',
    displayName: 'Alex Chen',
    bio: 'Upcoming music producer with a unique sound blending electronic and indie rock.',
    sampleContent: 'Check out my latest track "Digital Dreams" - a fusion of ambient sounds and electronic beats!',
    followers: 2500,
    totalInvestments: 0,
    discoveryIndex: 85,
    totalRevenue: 0,
    isProfileComplete: true,
    createdAt: new Date(),
  },
  {
    id: 'creator-2',
    uid: 'demo-creator-2',
    displayName: 'Sarah Johnson',
    bio: 'Fashion influencer and lifestyle content creator sharing sustainable fashion tips.',
    sampleContent: 'My latest video shows 5 ways to style the same dress for different occasions!',
    followers: 1800,
    totalInvestments: 0,
    discoveryIndex: 72,
    totalRevenue: 0,
    isProfileComplete: true,
    createdAt: new Date(),
  },
  {
    id: 'creator-3',
    uid: 'demo-creator-3',
    displayName: 'Mike Rodriguez',
    bio: 'Fitness coach and nutrition expert helping people achieve their health goals.',
    sampleContent: 'Here\'s my 15-minute morning routine that changed my life!',
    followers: 3200,
    totalInvestments: 0,
    discoveryIndex: 91,
    totalRevenue: 0,
    isProfileComplete: true,
    createdAt: new Date(),
  }
];

export const demoInvestments = [
  {
    id: 'inv-1',
    fanId: 'demo-fan-1',
    fanName: 'Demo Fan',
    creatorId: 'creator-1',
    amount: 100,
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    revenueShare: 25.50,
  },
  {
    id: 'inv-2',
    fanId: 'demo-fan-1',
    fanName: 'Demo Fan',
    creatorId: 'creator-2',
    amount: 200,
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
    revenueShare: 45.20,
  }
];
