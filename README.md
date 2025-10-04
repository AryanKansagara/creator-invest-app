# Creator Invest App

A platform where fans can invest in upcoming creators and share in their success through revenue sharing.

## Features

- **User Authentication**: Separate signup flows for fans and creators
- **Creator Discovery Feed**: TikTok/IG-style feed to discover new creators
- **Investment System**: Fans can invest tokens in creators they believe in
- **Growth Simulation**: Simulate creator growth and ad revenue generation
- **Revenue Sharing**: Automatic distribution of revenue between creators, investors, and platform
- **Dashboards**: Separate dashboards for fans and creators with analytics

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, TailwindCSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **UI Components**: Radix UI, Lucide React icons
- **State Management**: React Context API

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd creator-invest-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Firebase

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Copy your Firebase config

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## How It Works

### For Fans
1. Sign up as a fan and receive 1000 tokens
2. Browse the discovery feed to find creators
3. Invest tokens in creators you believe in
4. Earn revenue share when creators succeed
5. Track your portfolio and earnings

### For Creators
1. Sign up as a creator
2. Complete your profile with bio and sample content
3. Get discovered by fans in the feed
4. Receive investments from fans
5. Simulate growth events to generate revenue
6. Share revenue with your investors

## Revenue Sharing Model

- **70%** goes to the creator
- **20%** goes to investors (proportional to their investment)
- **10%** goes to the platform

## Development

The app is built with modern React patterns and Firebase for real-time data synchronization. Key components include:

- `AuthContext`: Manages user authentication and profile data
- `FanDashboard`: Discovery feed and investment interface
- `CreatorDashboard`: Profile management and growth simulation
- Firebase collections: `users`, `creators`, `investments`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License
