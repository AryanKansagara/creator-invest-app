# 🎉 Creator Invest App - Demo Mode

The app is now running in **demo mode** since Firebase is not configured yet. You can test all the features immediately!

## 🚀 **How to Test the App**

### **Step 1: Access the App**
- Open your browser and go to: **http://localhost:3001**
- The app will automatically run in demo mode

### **Step 2: Test as a Fan**
1. **Sign Up as Fan**:
   - Click "Sign up as Fan"
   - Use any email (e.g., `fan@demo.com`)
   - Use any password
   - Enter your name

2. **Explore the Discovery Feed**:
   - Browse 3 demo creators
   - Each has different stats and sample content
   - Try investing different amounts

3. **Check Your Portfolio**:
   - View your wallet balance (starts with 1000 tokens)
   - See your investment history
   - Check your badges and leaderboard position

### **Step 3: Test as a Creator**
1. **Sign Up as Creator**:
   - Click "Sign up as Creator"
   - Use any email (e.g., `creator@demo.com`)
   - Use any password
   - Enter your name

2. **Complete Your Profile**:
   - Add a bio
   - Add sample content
   - Click "Complete Profile"

3. **Use Growth Simulation**:
   - Click "Simulate Growth Event"
   - Watch your followers and revenue increase
   - See how revenue gets distributed

## 🎯 **Demo Features to Showcase**

### **For Fans:**
- ✅ **Discovery Feed**: Browse creators with stats
- ✅ **Investment System**: Invest tokens in creators
- ✅ **Portfolio Tracking**: See investments and earnings
- ✅ **Badges**: Earn achievements for investing
- ✅ **Leaderboard**: Compete with other fans

### **For Creators:**
- ✅ **Profile Setup**: Complete creator profiles
- ✅ **Growth Simulation**: Simulate viral moments
- ✅ **Revenue Tracking**: See earnings and investor payouts
- ✅ **Analytics**: Track followers and discovery index

## 🔥 **To Enable Full Firebase Mode**

When you're ready to use real Firebase:

1. **Create Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Create Firestore database

2. **Add Environment Variables**:
   - Create `.env.local` file in project root
   - Add your Firebase config:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

3. **Restart the Server**:
   - Stop the current server (Ctrl+C)
   - Run `npm run dev` again
   - The app will automatically switch to Firebase mode

## 🎨 **What's Included**

- **Modern UI**: Beautiful gradients, animations, and responsive design
- **Real-time Updates**: All data updates instantly
- **Gamification**: Badges, leaderboards, and progress tracking
- **Revenue Sharing**: Automatic distribution of earnings
- **Growth Simulation**: Mock viral moments and ad revenue
- **Role-based Dashboards**: Different experiences for fans vs creators

## 🏆 **Perfect for Hackathon Demo**

This app demonstrates:
- **Smart Economies**: Revenue sharing between creators and investors
- **Future of Work**: New ways for creators to get funded
- **User Experience**: Intuitive discovery and investment flow
- **Gamification**: Engaging features that drive user retention

Enjoy testing the app! 🚀
